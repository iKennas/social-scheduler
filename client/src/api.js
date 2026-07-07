const API = import.meta.env.VITE_API_URL || "";

export async function api(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || res.statusText);
  }
  return data;
}

export function fetchPlatforms() {
  return api("/api/platforms");
}

export function fetchPosts() {
  return api("/api/posts");
}

export function createPost(payload) {
  return api("/api/posts", { method: "POST", body: payload });
}

export function generateCaption(topic, tone) {
  return api("/api/ai/caption", { method: "POST", body: { topic, tone } });
}
