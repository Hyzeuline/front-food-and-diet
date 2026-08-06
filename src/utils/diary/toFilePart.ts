export const toFilePart = (uri: string, index: number) => {
  const name = uri.split("/").pop() || `photo-${index}.jpg`;
  const type = name.toLowerCase().endsWith(".png") ? "image/png" : "image/jpeg";
  return { uri, name, type } as unknown as Blob;
};
