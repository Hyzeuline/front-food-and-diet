import { toFilePart } from "../toFilePart";

type FilePart = { uri: string; name: string; type: string };

const asPart = (uri: string, index: number) =>
  toFilePart(uri, index) as unknown as FilePart;

describe("toFilePart", () => {
  it("should extract the file name from the uri", () => {
    expect(asPart("file:///a/b/photo.jpg", 0).name).toBe("photo.jpg");
  });

  it("should fall back to photo-{index}.jpg when the uri has no name", () => {
    expect(asPart("", 2).name).toBe("photo-2.jpg");
  });

  it("should use image/png for a .png file", () => {
    expect(asPart("file:///x/pic.png", 0).type).toBe("image/png");
  });

  it("should use image/jpeg for any other extension", () => {
    expect(asPart("file:///x/pic.jpg", 0).type).toBe("image/jpeg");
  });

  it("should keep the original uri", () => {
    const uri = "file:///x/pic.jpg";
    expect(asPart(uri, 0).uri).toBe(uri);
  });
});
