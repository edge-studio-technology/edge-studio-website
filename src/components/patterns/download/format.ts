import type { DownloadFile } from '../../../constants/downloads';

export function formatSize(sizeBytes: number) {
  return `${Math.round(sizeBytes / 1_000_000)} MB`;
}

export function fileType(file: DownloadFile) {
  return file.fileName.slice(file.fileName.lastIndexOf('.'));
}

export function downloadLabel(file: DownloadFile, target: string) {
  return `Download Edge Studio ${file.version} for ${target} (${fileType(file)}, ${formatSize(file.sizeBytes)})`;
}
