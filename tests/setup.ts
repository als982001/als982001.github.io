import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// vitest globals가 꺼져 있으면 RTL 자동 cleanup이 돌지 않아서 직접 등록한다
afterEach(() => {
  cleanup();
});
