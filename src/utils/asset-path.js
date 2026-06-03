/** 站点根路径，兼容 GitHub Pages 子目录（如 /777/） */
export function getBasePath() {
  const { pathname } = window.location;
  if (pathname.endsWith("/")) return pathname;
  const file = pathname.slice(pathname.lastIndexOf("/") + 1);
  if (file.includes(".")) {
    return pathname.slice(0, pathname.lastIndexOf("/") + 1);
  }
  return `${pathname}/`;
}

/** 音频候选路径（按优先级尝试） */
export function audioCandidates(filename) {
  const base = getBasePath();
  return [
    `${base}public/audio/${encodeURIComponent(filename)}`,
    `./public/audio/${encodeURIComponent(filename)}`,
    `${base}audio/${encodeURIComponent(filename)}`,
    `/audio/${encodeURIComponent(filename)}`,
  ];
}

/** 图片候选路径 */
export function imageCandidates(filename) {
  const base = getBasePath();
  return [
    `${base}public/images/${encodeURIComponent(filename)}`,
    `./public/images/${encodeURIComponent(filename)}`,
    `${base}images/${encodeURIComponent(filename)}`,
    `/images/${encodeURIComponent(filename)}`,
  ];
}
