#!/usr/bin/env node
// Checks the wording of the built home page (run after `npm run build`).
//
//   node scripts/check-wording.mjs [path/to/index.html]   default: dist/client/index.html
//   node scripts/check-wording.mjs --self-test
//
// Rule 1: "Pi" (as a word) or "Raspberry Pi" may appear only inside an element that has, or sits
//         under an element that has, the attribute data-pi-ok. The meta description is exempt.
// Rule 2: "Coming soon" may appear only inside an element with (or under) data-unreleased.
// Checked: text nodes, the <title>, and the alt, aria-label and title attributes.

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_FILE = path.join(ROOT, 'dist/client/index.html');

const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
]);
const RAW_TEXT_ELEMENTS = new Set(['script', 'style']);
const CHECKED_ATTRIBUTES = ['alt', 'aria-label', 'title'];
const PI_PATTERN = /raspberry\s+pi|\bpi\b/gi;
const COMING_SOON_PATTERN = /coming soon/gi;

function decodeEntities(text) {
  const named = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    '#39': "'",
  };
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, body) => {
    const lower = body.toLowerCase();
    if (lower.startsWith('#x'))
      return String.fromCodePoint(parseInt(lower.slice(2), 16));
    if (lower.startsWith('#'))
      return String.fromCodePoint(parseInt(lower.slice(1), 10));
    return named[lower] ?? entity;
  });
}

function parseAttributes(source) {
  const attributes = {};
  const pattern =
    /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    attributes[match[1].toLowerCase()] = decodeEntities(
      match[2] ?? match[3] ?? match[4] ?? '',
    );
  }
  return attributes;
}

// Returns the text pieces of the document, each with whether it sits in a data-pi-ok or
// data-unreleased region and where it came from.
export function collectText(html) {
  const pieces = [];
  const stack = [];
  const inRegion = (attribute) =>
    stack.some((element) => attribute in element.attributes);
  const push = (text, source) => {
    if (!text.trim()) return;
    pieces.push({
      text: text.replace(/\s+/g, ' '),
      source,
      piOk: inRegion('data-pi-ok'),
      unreleased: inRegion('data-unreleased'),
    });
  };

  let index = 0;
  while (index < html.length) {
    const lt = html.indexOf('<', index);
    if (lt === -1) {
      push(decodeEntities(html.slice(index)), 'text');
      break;
    }
    if (lt > index)
      push(decodeEntities(html.slice(index, lt)), currentSource(stack));

    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt + 4);
      index = end === -1 ? html.length : end + 3;
      continue;
    }
    if (html.startsWith('<!', lt) || html.startsWith('<?', lt)) {
      const end = html.indexOf('>', lt);
      index = end === -1 ? html.length : end + 1;
      continue;
    }

    const tagMatch =
      /^<(\/?)([a-zA-Z][^\s/>]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/.exec(
        html.slice(lt),
      );
    if (!tagMatch) {
      push('<', currentSource(stack));
      index = lt + 1;
      continue;
    }
    const [whole, closing, rawName, rest] = tagMatch;
    const name = rawName.toLowerCase();
    index = lt + whole.length;

    if (closing) {
      const openIndex = stack.findLastIndex((element) => element.name === name);
      if (openIndex !== -1) stack.length = openIndex;
      continue;
    }

    const selfClosing = /\/\s*$/.test(rest);
    const attributes = parseAttributes(
      selfClosing ? rest.replace(/\/\s*$/, '') : rest,
    );
    const element = { name, attributes };

    // The page descriptions list all three platforms on purpose; every other
    // meta content (og:title and so on) is checked like visible text.
    const metaKey = (
      attributes.name ??
      attributes.property ??
      ''
    ).toLowerCase();
    const isMetaDescription =
      name === 'meta' &&
      (metaKey === 'description' || metaKey === 'og:description');
    if (!isMetaDescription) {
      stack.push(element);
      for (const attribute of CHECKED_ATTRIBUTES) {
        if (attribute in attributes)
          push(attributes[attribute], `<${name} ${attribute}>`);
      }
      if (name === 'meta' && 'content' in attributes)
        push(attributes.content, `<meta ${metaKey || 'content'}>`);
      stack.pop();
    }

    if (RAW_TEXT_ELEMENTS.has(name)) {
      const close = html.toLowerCase().indexOf(`</${name}`, index);
      const end = close === -1 ? html.length : html.indexOf('>', close);
      index = end === -1 ? html.length : end + 1;
      continue;
    }
    if (!VOID_ELEMENTS.has(name) && !selfClosing) stack.push(element);
  }
  return pieces;
}

function currentSource(stack) {
  return stack.some((element) => element.name === 'title') ? '<title>' : 'text';
}

function context(text, start, length) {
  const from = Math.max(0, start - 30);
  const to = Math.min(text.length, start + length + 30);
  return `${from > 0 ? '…' : ''}${text.slice(from, to)}${to < text.length ? '…' : ''}`;
}

export function checkWording(rawHtml) {
  // React separates joined text with <!-- --> comments; drop all comments first
  // so a phrase split by one ("Coming<!-- --> soon") is still seen whole.
  const html = rawHtml.replace(/<!--[\s\S]*?-->/g, '');
  const failures = [];
  const allowedPi = [];
  for (const piece of collectText(html)) {
    for (const match of piece.text.matchAll(PI_PATTERN)) {
      const entry = {
        rule: 'pi',
        source: piece.source,
        match: match[0],
        context: context(piece.text, match.index, match[0].length),
      };
      (piece.piOk ? allowedPi : failures).push(entry);
    }
    if (!piece.unreleased) {
      for (const match of piece.text.matchAll(COMING_SOON_PATTERN)) {
        failures.push({
          rule: 'coming-soon',
          source: piece.source,
          match: match[0],
          context: context(piece.text, match.index, match[0].length),
        });
      }
    }
  }
  return { failures, allowedPi };
}

function selfTest() {
  const cases = [
    {
      name: 'passing page',
      html: `<!DOCTYPE html><html><head><title>Edge Studio</title>
        <meta name="description" content="Runs on Raspberry Pi, Mac and Windows."><style>.pi{}</style></head>
        <body><!-- Raspberry Pi --><p>Desktop app for Mac and Windows.</p>
        <section data-pi-ok><h2>Raspberry Pi</h2><img src="a.jpg" alt="A Pi board"><br><p>Install on your Pi.</p></section>
        <ul><li data-unreleased><span>Coming soon</span></li></ul>
        <svg><path d="M0 0"/><use href="#x"/></svg><p>Pipeline and Pixel are fine.</p>
        <script>const s = "Raspberry Pi coming soon";</script></body></html>`,
      expectFailures: 0,
      expectAllowed: 3,
    },
    {
      name: 'stray Raspberry Pi',
      html: `<html><body><div data-pi-ok><p>Pi is fine here</p></div>
        <p>Built for the Raspberry Pi.</p><img alt="Pi"></body></html>`,
      expectFailures: 2,
      expectAllowed: 1,
    },
    {
      name: 'stray Coming soon',
      html: `<html><body><ul><li data-unreleased>Coming soon</li><li><span aria-label="Marketplace, coming soon">Marketplace</span></li>
        <li><svg><circle r="1"/></svg>Coming Soon</li></ul></body></html>`,
      expectFailures: 2,
      expectAllowed: 0,
    },
    {
      name: 'split, lower-case and meta wording',
      html: `<html><head><meta property="og:title" content="Build Raspberry Pi projects">
        <meta property="og:description" content="Runs on Raspberry Pi, Mac and Windows."></head>
        <body><p>Marketplace: Coming<!-- --> soon</p><p>Built for the raspberry pi.</p></body></html>`,
      expectFailures: 3,
      expectAllowed: 0,
    },
  ];
  let wrong = 0;
  for (const testCase of cases) {
    const { failures, allowedPi } = checkWording(testCase.html);
    const ok =
      failures.length === testCase.expectFailures &&
      allowedPi.length === testCase.expectAllowed;
    if (!ok) wrong += 1;
    console.log(
      `${ok ? 'ok  ' : 'FAIL'} ${testCase.name}: ${failures.length} failure(s), ${allowedPi.length} allowed Pi ` +
        `(expected ${testCase.expectFailures} and ${testCase.expectAllowed})`,
    );
  }
  if (wrong > 0) {
    console.error(`check-wording self-test: ${wrong} case(s) misjudged.`);
    process.exit(1);
  }
  console.log('check-wording self-test: all cases judged correctly.');
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) {
    selfTest();
    return;
  }
  const file = path.resolve(args[0] ?? DEFAULT_FILE);
  let html;
  try {
    html = await readFile(file, 'utf8');
  } catch {
    console.error(
      `check-wording: cannot read ${file}. Run npm run build first.`,
    );
    process.exit(1);
  }
  const { failures, allowedPi } = checkWording(html);

  console.log(`check-wording: ${path.relative(ROOT, file) || file}`);
  console.log(
    `Allowed Pi mentions inside data-pi-ok regions: ${allowedPi.length}`,
  );
  for (const entry of allowedPi)
    console.log(`  allowed ${entry.source}: "${entry.context}"`);

  for (const entry of failures) {
    const label =
      entry.rule === 'pi'
        ? `"${entry.match}" outside data-pi-ok`
        : `"${entry.match}" outside data-unreleased`;
    console.log(`FAIL ${label} (${entry.source}): "${entry.context}"`);
  }
  if (failures.length > 0) {
    console.error(`check-wording: ${failures.length} failure(s).`);
    process.exit(1);
  }
  console.log('check-wording: no stray Pi or Coming soon wording.');
}

await main();
