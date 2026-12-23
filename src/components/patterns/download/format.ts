import type { DownloadFile } from '../../../constants/downloads';

export function formatSize(sizeBytes: number) {
  return `${Math.round(sizeBytes / 1_000_000)} MB`;
}

function fileType(file: DownloadFile) {
  return file.fileName.slice(file.fileName.lastIndexOf('.'));
}

// The accessible name starts with the visible label (WCAG 2.5.3).
export function downloadLabel(
  file: DownloadFile,
  visibleLabel: string,
  target: string,
) {
  return `${visibleLabel}: Edge Studio ${file.version} for ${target}, ${fileType(file)}, ${formatSize(file.sizeBytes)}`;
}
