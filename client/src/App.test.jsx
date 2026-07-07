import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import App from "./App";

vi.mock("./api", () => ({
  fetchPlatforms: vi.fn(() => Promise.resolve({ platforms: ["twitter", "linkedin"] })),
  fetchPosts: vi.fn(() => Promise.resolve({ posts: [] })),
  createPost: vi.fn(() => Promise.resolve({ post: { id: "1" } })),
  generateCaption: vi.fn(() =>
    Promise.resolve({ caption: "Stub caption about GraphQL", model: "stub-v0" })
  ),
}));

import * as api from "./api";

describe("App", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders scheduler heading", async () => {
    render(<App />);
    expect(await screen.findByText("Social Scheduler")).toBeTruthy();
    expect(screen.getByText(/mock Twitter/)).toBeTruthy();
  });

  it("generates AI caption into textarea", async () => {
    render(<App />);
    const buttons = await screen.findAllByText("AI caption (stub)");
    fireEvent.click(buttons[0]);
    await waitFor(() => {
      expect(api.generateCaption).toHaveBeenCalled();
      expect(screen.getByDisplayValue(/Stub caption/)).toBeTruthy();
    });
  });
});
