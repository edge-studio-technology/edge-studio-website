import {
  externalLinks,
  landingCopy,
  piInstallCommand,
  platformCards,
} from '../../constants/landing';
import { downloads } from '../../constants/downloads';
import { CopyableCode } from '../ui/CopyableCode';
import { CapabilityMatrix } from './download/CapabilityMatrix';
import {
  CardLink,
  DownloadButton,
  FileMeta,
  Note,
  PlatformCard,
} from './download/PlatformCard';
import { downloadLabel } from './download/format';
import { usePlatformHint } from './download/usePlatformHint';

export function DownloadSection() {
  const hint = usePlatformHint();
  const { pi, mac, windows } = platformCards;
  const { macArm64, macX64, windowsX64 } = downloads;

  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="instrument-panel scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <span className="label-mono text-accent-on-dark">
            {landingCopy.downloadEyebrow}
          </span>
          <h2
            id="download-title"
            className="type-heading mt-4 text-4xl text-core-white"
          >
            {landingCopy.downloadTitle}
          </h2>
          <p className="mt-4 text-inverse-muted">{landingCopy.downloadText}</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <PlatformCard
            platform="pi"
            anchorId="install"
            name={pi.name}
            summary={pi.summary}
            isVisitorPlatform={hint === 'pi'}
            piOk
            footer={
              <CardLink href={externalLinks.installGuidePi}>
                {pi.guideLink}
              </CardLink>
            }
          >
            <Note>{pi.how}</Note>
            <div>
              <p className="label-mono mb-2 text-accent-on-dark">
                {pi.commandLabel}
              </p>
              <CopyableCode value={piInstallCommand} />
              <div className="mt-2">
                <CardLink href={externalLinks.verifiedInstall}>
                  {pi.verifiedLink}
                </CardLink>
              </div>
            </div>
            <Note label={pi.requirementsLabel}>{pi.requirements}</Note>
          </PlatformCard>

          <PlatformCard
            platform="mac"
            name={mac.name}
            summary={mac.summary}
            summaryPiOk
            isVisitorPlatform={hint === 'mac'}
            footer={
              <>
                <CardLink href={externalLinks.installGuideMac}>
                  {mac.guideLink}
                </CardLink>
                <CardLink href={macArm64.releaseUrl}>
                  {landingCopy.downloadReleaseNotes} v{macArm64.version}
                </CardLink>
              </>
            }
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <DownloadButton
                  href={macArm64.url}
                  label={mac.appleSilicon}
                  ariaLabel={downloadLabel(
                    macArm64,
                    mac.appleSilicon,
                    'Mac with Apple Silicon',
                  )}
                />
                <FileMeta file={macArm64} />
              </div>
              <div>
                <DownloadButton
                  href={macX64.url}
                  label={mac.intel}
                  ariaLabel={downloadLabel(macX64, mac.intel, 'Mac with Intel')}
                />
                <FileMeta file={macX64} />
              </div>
            </div>
            <Note>{mac.whichMac}</Note>
            <Note label={mac.firstLaunchLabel}>{mac.firstLaunch}</Note>
            <Note>{mac.update}</Note>
          </PlatformCard>

          <PlatformCard
            platform="windows"
            name={windows.name}
            summary={windows.summary}
            summaryPiOk
            isVisitorPlatform={hint === 'windows'}
            footer={
              <>
                <CardLink href={externalLinks.installGuideWindows}>
                  {windows.guideLink}
                </CardLink>
                <CardLink href={windowsX64.releaseUrl}>
                  {landingCopy.downloadReleaseNotes} v{windowsX64.version}
                </CardLink>
              </>
            }
          >
            <div>
              <DownloadButton
                href={windowsX64.url}
                label={windows.button}
                ariaLabel={downloadLabel(windowsX64, windows.button, 'Windows')}
              />
              <FileMeta file={windowsX64} />
            </div>
            <Note label={windows.requirementsLabel}>
              {windows.requirements}
            </Note>
            <Note label={windows.signedLabel}>{windows.smartScreen}</Note>
          </PlatformCard>
        </div>

        <CapabilityMatrix />

        <nav
          aria-label="More download resources"
          className="relative z-10 mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-inverse-line pt-6"
        >
          <CardLink href={externalLinks.releases}>
            {landingCopy.downloadLinks.releases}
          </CardLink>
          <CardLink href={externalLinks.installGuides}>
            {landingCopy.downloadLinks.installGuides}
          </CardLink>
          <CardLink href={externalLinks.github}>
            {landingCopy.downloadLinks.source}
          </CardLink>
        </nav>
      </div>
    </section>
  );
}
