import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { request } from "./helpers/request.js";
import { resetStore } from "../src/store.js";

describe("social-scheduler API", () => {
  beforeEach(() => {
    resetStore();
  });

  it("lists platforms", async () => {
    const res = await request("/api/platforms");
    assert.equal(res.status, 200);
    assert.ok(res.body.platforms.includes("twitter"));
  });

  it("creates and lists posts", async () => {
    const create = await request("/api/posts", {
      method: "POST",
      body: {
        content: "Hello world",
        platforms: ["twitter", "linkedin"],
        scheduledAt: "2030-01-01T12:00:00.000Z",
      },
    });
    assert.equal(create.status, 201);
    assert.equal(create.body.post.status, "scheduled");

    const list = await request("/api/posts");
    assert.equal(list.body.posts.length, 1);
  });

  it("rejects empty content", async () => {
    const res = await request("/api/posts", { method: "POST", body: { content: "  " } });
    assert.equal(res.status, 400);
  });

  it("generates AI caption stub", async () => {
    const res = await request("/api/ai/caption", {
      method: "POST",
      body: { topic: "GraphQL", tone: "casual" },
    });
    assert.equal(res.status, 200);
    assert.match(res.body.caption, /GraphQL/);
    assert.equal(res.body.model, "stub-v0");
  });

  it("publishes a post via mock platforms", async () => {
    const create = await request("/api/posts", {
      method: "POST",
      body: { content: "Ship it", platforms: ["mastodon"] },
    });
    const id = create.body.post.id;
    const pub = await request(`/api/posts/${id}/publish`, { method: "POST" });
    assert.equal(pub.status, 200);
    assert.equal(pub.body.post.status, "published");
    assert.ok(pub.body.results.mastodon.ok);
  });
});
