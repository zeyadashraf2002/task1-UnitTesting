import stringReverse  from "../input.js"; // أو المسار الصحيح

describe("stringReverse", function () {
  it("should return type string", function () {
    let result = stringReverse("Ali");
    expect(typeof result).toBe("string");
  });

  it("should reverse the given string correctly", function () {
    let result = stringReverse("Ali");
    expect(result).toBe("ilA");
  });

  it("should return string with same length as input", function () {
    let input = "Hello";
    let result = stringReverse(input);
    expect(result.length).toBe(input.length);
  });
});
