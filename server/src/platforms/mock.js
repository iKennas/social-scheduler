/** Mock social platform publishers — no real API keys required. */

const latencyMs = 30;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function publishToPlatform(platform, content) {
  await delay(latencyMs);
  if (!content?.trim()) {
    return { ok: false, error: "empty content" };
  }
  return {
    ok: true,
    platform,
    postId: `${platform}-${Date.now()}`,
    url: `https://${platform}.example/posts/${Date.now()}`,
    preview: content.slice(0, 80),
  };
}

export async function publishToAll(platforms, content) {
  const results = {};
  for (const platform of platforms) {
    results[platform] = await publishToPlatform(platform, content);
  }
  return results;
}
