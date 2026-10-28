export const buildOptimizedImageUrl = (url: string | null): string | null => {
  if (!url) return null;
  return url.replace("/upload/", "/upload/f_auto,q_auto,w_400/");
};
