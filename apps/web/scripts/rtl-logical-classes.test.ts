import { describe, expect, test } from "vitest";
import { toLogicalClasses } from "./rtl-logical-classes";

describe("toLogicalClasses", () => {
  test("rewrites margin, padding and inset utilities", () => {
    expect(toLogicalClasses(`className="ml-2 mr-auto pl-4 pr-[10px] left-0 right-3"`)).toBe(
      `className="ms-2 me-auto ps-4 pe-[10px] start-0 end-3"`
    );
  });

  test("keeps variants, negatives and important modifiers", () => {
    expect(toLogicalClasses(`"md:ml-4 hover:pr-2 -ml-1 !pl-0 group-hover:-right-2"`)).toBe(
      `"md:ms-4 hover:pe-2 -ms-1 !ps-0 group-hover:-end-2"`
    );
  });

  test("rewrites text alignment, borders and corner radii", () => {
    expect(
      toLogicalClasses(
        `"text-left text-right border-l border-r-2 border-l-slate-200 rounded-l-lg rounded-tr-md rounded-br"`
      )
    ).toBe(
      `"text-start text-end border-s border-e-2 border-s-slate-200 rounded-s-lg rounded-se-md rounded-ee"`
    );
  });

  test("works inside template literals and cn() calls", () => {
    expect(toLogicalClasses("cn(`ml-2 ${x}`, isOpen && 'pr-4')")).toBe("cn(`ms-2 ${x}`, isOpen && 'pe-4')");
  });

  test("leaves centering insets alone because translate-x is physical", () => {
    const input = `"absolute left-1/2 -translate-x-1/2 right-[50%]"`;
    expect(toLogicalClasses(input)).toBe(input);
  });

  test("skips classes already scoped to a direction with ltr:/rtl:", () => {
    const input = `"ltr:rounded-r-xl rtl:rounded-l-xl rtl:hover:ml-2"`;
    expect(toLogicalClasses(input)).toBe(input);
  });

  test("does not touch unrelated identifiers or already-logical classes", () => {
    const input = `const html = "<div>"; style={{ marginLeft: 4 }} "ms-2 pe-4 start-0 text-start border-s" "premium-plan" "left" "mlx-2"`;
    expect(toLogicalClasses(input)).toBe(input);
  });
});
