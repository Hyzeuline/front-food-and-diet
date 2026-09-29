import { EMAIL_REGEX } from "../emailValidators";

describe("EMAIL_REGEX", () => {
  it("should match a valid email", () => {
    expect(EMAIL_REGEX.test("iseline@gmail.com")).toBe(true);
  });

  it("should match an email with subdomain", () => {
    expect(EMAIL_REGEX.test("iseline@mail.example.com")).toBe(true);
  });

  it("should reject an email without @", () => {
    expect(EMAIL_REGEX.test("iselinegmail.com")).toBe(false);
  });

  it("should reject an email without domain", () => {
    expect(EMAIL_REGEX.test("iseline@")).toBe(false);
  });

  it("should reject an email without extension", () => {
    expect(EMAIL_REGEX.test("iseline@gmail")).toBe(false);
  });

  it("should reject an email with spaces", () => {
    expect(EMAIL_REGEX.test("ise line@gmail.com")).toBe(false);
  });

  it("should reject an empty string", () => {
    expect(EMAIL_REGEX.test("")).toBe(false);
  });
});
