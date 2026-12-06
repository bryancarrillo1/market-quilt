import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CompanyLogo } from "@/components/CompanyLogo";
import { logoInitial, logoUrl } from "@/lib/logo";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("logoUrl", () => {
  it("builds a Logo.dev ticker URL that 404s instead of returning a generated monogram", () => {
    const url = new URL(logoUrl("COST", 24, "pk_test")!);
    expect(url.origin + url.pathname).toBe("https://img.logo.dev/ticker/COST");
    expect(url.searchParams.get("token")).toBe("pk_test");
    expect(url.searchParams.get("size")).toBe("24");
    expect(url.searchParams.get("fallback")).toBe("404");
  });

  it("returns null without a key", () => {
    expect(logoUrl("COST", 24, null)).toBeNull();
  });
});

describe("logoInitial", () => {
  it("uses the first letter of the company name", () => {
    expect(logoInitial("McDonald's")).toBe("M");
    expect(logoInitial("intuitive Surgical")).toBe("I");
  });
});

describe("CompanyLogo", () => {
  it("shows the initial immediately and requests no image when the key is missing", () => {
    vi.stubEnv("NEXT_PUBLIC_LOGO_DEV_TOKEN", "");
    const html = renderToStaticMarkup(createElement(CompanyLogo, { ticker: "ADP", name: "ADP", size: "sm" }));
    expect(html).toContain('data-fallback="true"');
    expect(html).toContain(">A</span>");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("logo.dev");
  });

  it("renders the logo image when a key is set", () => {
    vi.stubEnv("NEXT_PUBLIC_LOGO_DEV_TOKEN", "pk_test");
    const html = renderToStaticMarkup(createElement(CompanyLogo, { ticker: "V", name: "Visa", size: "lg", priority: true }));
    expect(html).toContain("<img");
    expect(html).toContain("https://img.logo.dev/ticker/V?");
    expect(html).toContain('class="logo logo--lg"');
    expect(html).not.toContain("data-fallback");
  });
});
