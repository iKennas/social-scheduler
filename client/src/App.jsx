import { useCallback, useEffect, useState } from "react";
import {
  createPost,
  fetchPlatforms,
  fetchPosts,
  generateCaption,
} from "./api";

export default function App() {
  const [platforms, setPlatforms] = useState([]);
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [selected, setSelected] = useState([]);
  const [scheduledAt, setScheduledAt] = useState("");
  const [topic, setTopic] = useState("our launch");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    const [{ platforms: plats }, { posts: list }] = await Promise.all([
      fetchPlatforms(),
      fetchPosts(),
    ]);
    setPlatforms(plats);
    setSelected(plats.slice(0, 1));
    setPosts(list);
  }, []);

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, [load]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createPost({
        content,
        platforms: selected,
        scheduledAt: scheduledAt || undefined,
      });
      setContent("");
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function onGenerateCaption() {
    setError("");
    try {
      const { caption } = await generateCaption(topic, "professional");
      setContent(caption);
    } catch (err) {
      setError(err.message);
    }
  }

  function togglePlatform(name) {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  }

  return (
    <div className="app">
      <h1>Social Scheduler</h1>
      <p className="sub">Queue posts to mock Twitter, LinkedIn, and Mastodon APIs.</p>

      {error && <p className="error">{error}</p>}

      <form onSubmit={onSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What are you posting?"
          required
        />
        <div className="platforms">
          {platforms.map((p) => (
            <label key={p}>
              <input
                type="checkbox"
                checked={selected.includes(p)}
                onChange={() => togglePlatform(p)}
              />{" "}
              {p}
            </label>
          ))}
        </div>
        <input
          type="datetime-local"
          value={scheduledAt}
          onChange={(e) => setScheduledAt(e.target.value)}
        />
        <div>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Caption topic"
          />
          <button type="button" className="secondary" onClick={onGenerateCaption}>
            AI caption (stub)
          </button>
        </div>
        <button type="submit" disabled={loading}>
          Schedule post
        </button>
      </form>

      <h2>Scheduled</h2>
      <ul className="posts">
        {posts.map((post) => (
          <li key={post.id}>
            <div>{post.content}</div>
            <div className="meta">
              {post.platforms.join(", ")} · {post.status} ·{" "}
              {new Date(post.scheduledAt).toLocaleString()}
            </div>
          </li>
        ))}
        {posts.length === 0 && <li>No posts yet.</li>}
      </ul>
    </div>
  );
}
