export function docVideoUrl({ id, isShort }: { id: string; isShort?: boolean }) {
  return `https://www.youtube.com/${isShort ? "shorts/" : "watch?v="}${id}`;
}
