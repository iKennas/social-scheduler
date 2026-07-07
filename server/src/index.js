import express from "express";
import cors from "cors";
import {
  createPost,
  getPost,
  listPosts,
  PLATFORMS,
  publishDuePosts,
} from "./store.js";
import { generateCaption } from "./ai/caption.js";
import { publishToAll } from "./platforms/mock.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/platforms", (_req, res) => {
  res.json({ platforms: PLATFORMS });
});

app.get("/api/posts", (_req, res) => {
  res.json({ posts: listPosts() });
});

app.post("/api/posts", (req, res) => {
  try {
    const post = createPost(req.body);
    res.status(201).json({ post });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/api/posts/:id", (req, res) => {
  const post = getPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "not found" });
  }
  res.json({ post });
});

app.post("/api/posts/:id/publish", async (req, res) => {
  const post = getPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "not found" });
  }
  const results = await publishToAll(post.platforms, post.content);
  post.status = "published";
  post.publishedResults = results;
  res.json({ post, results });
});

app.post("/api/publish-due", (_req, res) => {
  const published = publishDuePosts();
  res.json({ count: published.length, posts: published });
});

app.post("/api/ai/caption", (req, res) => {
  const result = generateCaption(req.body || {});
  res.json(result);
});

export default app;

if (process.argv[1]?.endsWith("index.js")) {
  const port = Number(process.env.PORT) || 4000;
  app.listen(port, () => {
    console.log(`social-scheduler API on http://localhost:${port}`);
  });
}
