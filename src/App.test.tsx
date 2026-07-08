import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import App from "./App";

describe("QiD landing page", () => {
  it("renders the hero, all five products, and the proof-of-value CTA", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /an ai ecosystem not a product/i,
      }),
    ).toBeInTheDocument();

    for (const product of [
      "QiD Connect",
      "QiD Orbit",
      "QiD Reason",
      "QiD Vaulta",
      "QiD Act",
    ]) {
      expect(
        screen.getByRole("heading", { name: product }),
      ).toBeInTheDocument();
    }

    expect(
      screen.getByRole("heading", {
        name: /see qid running on your data/i,
      }),
    ).toBeInTheDocument();
  });

  it("uses Space Grotesk for English and IBM Plex Sans Thai Looped for Thai", () => {
    const { container } = render(<App />);
    const app = container.firstElementChild;

    expect(app).toHaveAttribute("lang", "en");
    expect(app).toHaveClass("font-space");

    fireEvent.click(screen.getByRole("button", { name: "TH" }));

    expect(app).toHaveAttribute("lang", "th");
    expect(app).toHaveClass("font-thai");
    expect(app).not.toHaveClass("font-space");
  });

  it("removes the header menu and renders the detailed Connect dashboard", () => {
    render(<App />);

    expect(screen.queryByRole("navigation", { name: /main navigation/i })).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /route once\. connect anywhere\./i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/^18$/)).toBeInTheDocument();
    expect(screen.getByText(/ready tools/i)).toBeInTheDocument();
    expect(screen.getByText(/cross-leaks/i)).toBeInTheDocument();
  });

  it("centers the mascot label content with Tailwind utilities", () => {
    render(<App />);

    const labelClassName = screen.getByText("Your AI co-pilot").parentElement?.className;

    expect(labelClassName).toContain("left-1/2");
    expect(labelClassName).toContain("-translate-x-1/2");
    expect(labelClassName).toContain("justify-center");
  });

  it("binds Tailwind dark utilities to the app data-theme instead of OS preference", () => {
    const styles = readFileSync("src/styles.css", "utf8");

    expect(styles).toContain("@custom-variant dark");
    expect(styles).toContain("[data-theme=\"dark\"]");
  });

  it("uses the uploaded local mascot files", () => {
    const appSource = readFileSync("src/App.tsx", "utf8");

    for (const file of [
      "mascot1.png",
      "mascot2.png",
      "mascot3.png",
      "mascot4.png",
      "mascot5.png",
      "mascot6.png",
    ]) {
      expect(appSource).toContain(`/assets/mascots/${file}`);
    }
  });

  it("lets product mascots float outside the visual frame", () => {
    const appSource = readFileSync("src/App.tsx", "utf8");

    expect(appSource).toContain("overflow-visible");
    expect(appSource).not.toContain("overflow-hidden rounded-lg border p-7");
  });

  it("stacks the Connect visual header on small screens", () => {
    const appSource = readFileSync("src/App.tsx", "utf8");

    expect(appSource).toContain("max-sm:flex-col max-sm:pr-16");
  });

  it("renders the reference-style product panels", () => {
    render(<App />);

    expect(screen.getByText(/qid orbit console/i)).toBeInTheDocument();
    expect(screen.getByText(/cost trend & risk signal/i)).toBeInTheDocument();
    expect(screen.getByText(/document index/i)).toBeInTheDocument();
    expect(screen.getByText(/workflow · loan onboarding/i)).toBeInTheDocument();
  });

  it("uses dots instead of checkmarks in the workflow visual", () => {
    const appSource = readFileSync("src/App.tsx", "utf8");

    expect(appSource).toContain("workflowDots");
    expect(appSource).toContain("before:content-['•']");
    expect(appSource).not.toContain("✓");
  });
});
