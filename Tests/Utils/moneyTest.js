import { formatMoney } from "../../scripts/Utils/money.js";

describe("test suite: formatMoney", () => {
  it("convert cents into dollar", () => {
    expect(formatMoney(2095)).toEqual("20.95");
  });

  it("works with 0", () => {
    expect(formatMoney(0)).toEqual("0.00");
  });

  it("round up to the nearest cent", () => {
    expect(formatMoney(2000.5)).toEqual("20.01");
    expect(formatMoney(2000.4)).toEqual("20.00");
    expect(formatMoney(2000.3)).toEqual("20.00");
  });

  it("works with negative value", () => {
    expect(formatMoney(-1000)).toEqual("-10.00");
  });
});
