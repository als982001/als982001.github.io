import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import App from "../src/App";

test("페이지에 이름이 보인다", () => {
  render(<App />);

  expect(screen.getAllByText("주재민").length).toBeGreaterThan(0);
});
