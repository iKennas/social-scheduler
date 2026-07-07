const PLATFORMS = ["twitter", "linkedin", "mastodon"];

const posts = [];
let nextId = 1;

export function listPosts() {
  return [...posts].sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));
}

export function createPost({ content, platforms, scheduledAt }) {
  if (!content?.trim()) {
    throw new Error("content is required");
  }
  const selected = platforms?.length ? platforms : ["twitter"];
  const invalid = selected.filter((p) => !PLATFORMS.includes(p));
  if (invalid.length) {
    throw new Error(`unknown platforms: ${invalid.join(", ")}`);
  }
  const post = {
    id: String(nextId++),
    content: content.trim(),
    platforms: selected,
    scheduledAt: scheduledAt || new Date().toISOString(),
    status: "scheduled",
    publishedResults: {},
  };
  posts.push(post);
  return post;
}

export function getPost(id) {
  return posts.find((p) => p.id === id) ?? null;
}

export function publishDuePosts(now = new Date()) {
  const due = posts.filter(
    (p) => p.status === "scheduled" && new Date(p.scheduledAt) <= now
  );
  for (const post of due) {
    post.status = "published";
    for (const platform of post.platforms) {
      post.publishedResults[platform] = { ok: true, id: `${platform}-${post.id}` };
    }
  }
  return due;
}

export function resetStore() {
  posts.length = 0;
  nextId = 1;
}

export { PLATFORMS };
