import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

describe("MODERGENCE homepage", () => {
  it("renders the core brand narrative", async () => {
    render(<App />);

    expect(
      await screen.findByText("让数字设计进入实体世界，让手工艺拥有可信记忆。"),
    ).toBeInTheDocument();

    expect(screen.getAllByText("北京模元涌现科技有限公司").length).toBeGreaterThan(0);
    expect(screen.getByText("模元涌现科技")).toBeInTheDocument();
    expect(screen.getAllByText("PLINK").length).toBeGreaterThan(0);
    expect(screen.getAllByText("MUDDHAS").length).toBeGreaterThan(0);
    expect(
      screen.getByText("两个项目，各自延展不同的实体表达方式。"),
    ).toBeInTheDocument();
  });
});
