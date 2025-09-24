import random from '../random.js';

describe("random function", function () {

  it("should return a number", function () {
    const result = random(1, 10);
    expect(typeof result).toBe("number");
  });

  it("should return number within the range 5 and 7", function () {
    const result = random(5, 7);
    expect(result).toBeGreaterThanOrEqual(5);
    expect(result).toBeLessThanOrEqual(7);
  });

  it("should return NaN if only one argument is passed", function () {
    const result = random(3); 
    expect(result).toBeNaN();
  });

});
