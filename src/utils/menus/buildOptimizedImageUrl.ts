export const buildOptimizedImageUrl = (url: string): string => {
  return url.replace("/upload/", "/upload/f_auto,q_auto,w_400/");
};
