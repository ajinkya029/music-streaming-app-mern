import { useEffect, useMemo, useState } from "react";
import {
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";
import {
  Home as HomeIcon,
  Search,
  Library,
  Plus,
  Heart,
  Music2,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Shuffle,
  Repeat,
  ChevronLeft,
  ChevronRight,
  Headphones,
  LogOut,
  LogIn,
  Waves,
  Sparkles,
  X,
} from "lucide-react";
import api from "./api";
import { demoTracks, moods } from "./data";
import { PlayerProvider, usePlayer } from "./PlayerContext";

const genreAliases = {
  Chill: ["chill", "ambient", "lo-fi", "lofi", "downtempo", "acoustic"],
  Pop: ["pop"],
  Electronic: ["electronic", "edm", "dance", "house", "techno", "synthwave"],
  Indie: ["indie", "alternative"],
};

function matchesGenre(track, genre) {
  const accepted = genreAliases[genre] || [genre.toLowerCase()];
  const value = String(track.genre || "").toLowerCase();
  return accepted.some((item) => value.includes(item));
}

function AuthModal({ close, success }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/auth/" + mode, form);
      localStorage.setItem("wave_token", data.token);
      success(data.user);
      close();
    } catch (e) {
      setError(e.response?.data?.message || "Unable to connect to API");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div
      className="backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <form className="modal" onSubmit={submit}>
        <button type="button" className="close" onClick={close}>
          <X />
        </button>
        <div className="brand">
          <Waves /> wave.
        </div>
        <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
        <p>Your soundtrack is waiting.</p>
        {mode === "register" && (
          <input
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={change}
            required
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={change}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password (8+ characters)"
          minLength="8"
          value={form.password}
          onChange={change}
          required
        />
        {error && <small className="error">{error}</small>}
        <button className="primary full" disabled={busy}>
          {busy ? "Please wait…" : mode === "login" ? "Log in" : "Sign up"}
        </button>
        <small className="switch">
          {mode === "login" ? "New to Wave?" : "Already a member?"}{" "}
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "Sign up" : "Log in"}
          </button>
        </small>
      </form>
    </div>
  );
}

function TrackRow({
  track,
  index,
  list,
  play,
  liked = false,
  onLike,
  playlists = [],
  onAddToPlaylist,
}) {
  return (
    <div className="track-row">
      <button className="number" onClick={() => play(track, list)}>
        {index + 1}
      </button>
      <img src={track.coverUrl} alt="" />
      <div className="track-info">
        <b>{track.title}</b>
        <span>{track.artist}</span>
      </div>
      <span className="album">{track.album}</span>
      {onAddToPlaylist && (
        <select
          className="playlist-select"
          aria-label={`Add ${track.title} to a playlist`}
          value=""
          onChange={(e) =>
            e.target.value && onAddToPlaylist(track, e.target.value)
          }
        >
          <option value="">＋ Playlist</option>
          {playlists.map((pl) => (
            <option key={pl._id} value={pl._id}>
              {pl.name}
            </option>
          ))}
          <option value="__create__">＋ Create new…</option>
        </select>
      )}
      {onLike && (
        <button
          aria-label={liked ? "Unlike track" : "Like track"}
          className={"heart " + (liked ? "on" : "")}
          onClick={() => onLike(track)}
        >
          <Heart size={17} fill={liked ? "currentColor" : "none"} />
        </button>
      )}
    </div>
  );
}

function Card({ track, list, play }) {
  return (
    <button className="track-card" onClick={() => play(track, list)}>
      <div className="cover">
        <img src={track.coverUrl} alt="" />
        <span>
          <Play fill="currentColor" />
        </span>
      </div>
      <b>{track.title}</b>
      <small>{track.artist}</small>
    </button>
  );
}

function Player({ liked, onLike }) {
  const p = usePlayer(),
    [showVol, setShowVol] = useState(false);
  const fmt = (n) =>
    `${Math.floor((n || 0) / 60)}:${String(Math.floor((n || 0) % 60)).padStart(2, "0")}`;
  if (!p.current)
    return (
      <footer className="player empty">
        ♪ &nbsp; Choose a track to start listening
      </footer>
    );
  const isLiked = liked.some((t) => t._id === p.current._id);
  return (
    <footer className="player">
      <div className="now">
        <img src={p.current.coverUrl} alt="" />
        <div>
          <b>{p.current.title}</b>
          <small>{p.current.artist}</small>
        </div>
        <button
          className={"heart " + (isLiked ? "on" : "")}
          onClick={() => onLike(p.current)}
        >
          <Heart size={17} fill={isLiked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="controls">
        <div className="control-buttons">
          <button
            className={p.shuffle ? "on" : ""}
            onClick={() => p.setShuffle(!p.shuffle)}
          >
            <Shuffle size={16} />
          </button>
          <button onClick={p.previous}>
            <SkipBack size={18} />
          </button>
          <button className="play" onClick={p.toggle}>
            {p.playing ? (
              <Pause fill="currentColor" />
            ) : (
              <Play fill="currentColor" />
            )}
          </button>
          <button onClick={p.next}>
            <SkipForward size={18} />
          </button>
          <button
            className={p.repeat ? "on" : ""}
            onClick={() => p.setRepeat(!p.repeat)}
          >
            <Repeat size={16} />
          </button>
        </div>
        <div className="seek">
          <small>{fmt(p.time)}</small>
          <input
            type="range"
            min="0"
            max={p.duration || 100}
            value={Math.min(p.time, p.duration || 100)}
            onChange={(e) => p.seek(+e.target.value)}
          />
          <small>{fmt(p.duration)}</small>
        </div>
      </div>
      <div className="volume">
        <button onClick={() => setShowVol(!showVol)}>
          <Volume2 size={18} />
        </button>
        {showVol && (
          <input
            type="range"
            min="0"
            max="1"
            step=".01"
            value={p.volume}
            onChange={(e) => p.setVolume(+e.target.value)}
          />
        )}
      </div>
    </footer>
  );
}

function Home({
  tracks,
  play,
  onGenre,
  liked,
  onLike,
  playlists,
  onAddToPlaylist,
}) {
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} /> YOUR SOUND, YOUR SPACE
          </div>
          <h1>
            Find your
            <br />
            <em>frequency.</em>
          </h1>
          <p>Good music. Great moods. All in one place.</p>
          <button
            className="primary"
            onClick={() => tracks[0] && play(tracks[0], tracks)}
          >
            <Headphones size={17} /> Start listening
          </button>
        </div>
        <div className="record">
          <div>W.</div>
        </div>
      </section>
      <section>
        <div className="section-title">
          <div className="eyebrow">MADE FOR YOUR MOOD</div>
          <h2>Explore your sound</h2>
        </div>
        <div className="moods">
          {moods.map((m) => (
            <button
              key={m.title}
              className="mood"
              style={{ background: m.color }}
              onClick={() => onGenre(m.title)}
            >
              <b>{m.title}</b>
              <img src={m.image} alt="" />
            </button>
          ))}
        </div>
      </section>
      <section>
        <div className="section-title">
          <div className="eyebrow">THE GOOD STUFF</div>
          <h2>Popular right now</h2>
        </div>
        <div className="cards">
          {tracks.slice(0, 8).map((t) => (
            <Card key={t._id} track={t} list={tracks} play={play} />
          ))}
        </div>
      </section>
      <section>
        <div className="section-title">
          <div className="eyebrow">PRESS PLAY</div>
          <h2>All tracks</h2>
        </div>
        <div className="track-list">
          {tracks.map((t, i) => (
            <TrackRow
              key={t._id}
              track={t}
              index={i}
              list={tracks}
              play={play}
              liked={liked.some((x) => x._id === t._id)}
              onLike={onLike}
              playlists={playlists}
              onAddToPlaylist={onAddToPlaylist}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function PlaylistView({
  play,
  tracks,
  refresh,
  notify,
  liked,
  onLike,
  playlists,
  onAddToPlaylist,
}) {
  const { id } = useParams();
  const [pl, setPl] = useState(null);
  useEffect(() => {
    setPl(null);
    api
      .get("/playlists/" + id)
      .then((r) => setPl(r.data))
      .catch(() => setPl(false));
  }, [id]);
  const add = async (track, playlistId) => {
    await onAddToPlaylist(track, playlistId);
    const { data } = await api.get("/playlists/" + id);
    setPl(data);
    refresh();
  };
  const remove = async (t) => {
    try {
      const { data } = await api.delete(`/playlists/${id}/tracks/${t._id}`);
      setPl(data);
      refresh();
    } catch {
      notify("Could not remove track");
    }
  };
  if (pl === null) return <div className="empty-state">Loading playlist…</div>;
  if (!pl)
    return (
      <div className="empty-state">
        Playlist unavailable. Log in to view your playlists.
      </div>
    );
  return (
    <>
      <div className="playlist-hero">
        <div className="playlist-art">
          <Music2 size={52} />
        </div>
        <div>
          <div className="eyebrow">PLAYLIST</div>
          <h1>{pl.name}</h1>
          <p>{pl.tracks.length} tracks · Created by you</p>
        </div>
      </div>
      <div className="actions">
        <button
          className="primary"
          onClick={() => pl.tracks.length && play(pl.tracks[0], pl.tracks)}
        >
          ▶ Play
        </button>
        <span className="playlist-hint">
          Add songs using the ＋ Playlist control beside any track
        </span>
      </div>
      {pl.tracks.map((t, i) => (
        <div className="playlist-line" key={t._id}>
          <TrackRow
            track={t}
            index={i}
            list={pl.tracks}
            play={play}
            liked={liked.some((x) => x._id === t._id)}
            onLike={onLike}
          />
          <button onClick={() => remove(t)}>Remove</button>
        </div>
      ))}
    </>
  );
}

function GenreView({
  tracks,
  play,
  liked,
  onLike,
  playlists,
  onAddToPlaylist,
}) {
  const { genre } = useParams();
  const title = genre.charAt(0).toUpperCase() + genre.slice(1).toLowerCase();
  const filtered = tracks.filter((t) => matchesGenre(t, title));
  return (
    <>
      <div className="eyebrow">BROWSE BY GENRE</div>
      <h1>{title} music</h1>
      <p className="genre-description">
        Explore {title.toLowerCase()} tracks from your music library.
      </p>
      {filtered.length ? (
        <div className="track-list">
          {filtered.map((t, i) => (
            <TrackRow
              key={t._id}
              track={t}
              index={i}
              list={filtered}
              play={play}
              liked={liked.some((x) => x._id === t._id)}
              onLike={onLike}
              playlists={playlists}
              onAddToPlaylist={onAddToPlaylist}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          No {title.toLowerCase()} tracks yet. Upload tracks with this genre to
          see them here.
        </div>
      )}
    </>
  );
}

function Shell() {
  const [tracks, setTracks] = useState(demoTracks),
    [user, setUser] = useState(null);
  const [playlists, setPlaylists] = useState([]),
    [liked, setLiked] = useState([]);
  const [modal, setModal] = useState(false),
    [query, setQuery] = useState(""),
    [toast, setToast] = useState("");
  const nav = useNavigate(),
    loc = useLocation(),
    p = usePlayer();
  const notify = (s) => {
    setToast(s);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 2600);
  };
  const refresh = async () => {
    try {
      const [a, b] = await Promise.all([
        api.get("/playlists"),
        api.get("/users/me/likes"),
      ]);
      setPlaylists(a.data);
      setLiked(b.data);
    } catch {
      setPlaylists([]);
      setLiked([]);
    }
  };
  useEffect(() => {
    api
      .get("/tracks")
      .then((r) => {
        if (r.data.length) setTracks(r.data);
      })
      .catch(() => {});
    if (localStorage.getItem("wave_token"))
      api
        .get("/auth/me")
        .then((r) => {
          setUser(r.data.user);
          refresh();
        })
        .catch(() => localStorage.removeItem("wave_token"));
  }, []);
  useEffect(() => {
    if (loc.pathname !== "/search") setQuery("");
  }, [loc.pathname]);
  const auth = (u) => {
    setUser(u);
    refresh();
    notify("Welcome, " + u.name.split(" ")[0]);
  };
  const logout = () => {
    localStorage.removeItem("wave_token");
    setUser(null);
    setLiked([]);
    setPlaylists([]);
    notify("Logged out");
  };
  const like = async (t) => {
    if (!user) {
      setModal(true);
      return;
    }
    const exists = liked.some((x) => x._id === t._id);
    try {
      if (exists) {
        await api.delete("/users/me/likes/" + t._id);
        setLiked((v) => v.filter((x) => x._id !== t._id));
      } else {
        await api.post("/users/me/likes/" + t._id);
        setLiked((v) => [t, ...v]);
      }
    } catch (e) {
      notify(e.response?.data?.message || "Could not update likes");
    }
  };
  const create = async (name) => {
    if (!user) {
      setModal(true);
      return null;
    }
    const playlistName = name || window.prompt("Playlist name");
    if (!playlistName?.trim()) return null;
    try {
      const { data } = await api.post("/playlists", {
        name: playlistName.trim(),
      });
      setPlaylists((v) => [data, ...v]);
      return data;
    } catch (e) {
      notify(e.response?.data?.message || "Could not create playlist");
      return null;
    }
  };
  const addToPlaylist = async (track, playlistId) => {
    if (!user) {
      setModal(true);
      return;
    }
    try {
      let targetId = playlistId;
      if (targetId === "__create__" || !targetId) {
        const created = await create();
        if (!created) return;
        targetId = created._id;
      }
      const { data } = await api.post(`/playlists/${targetId}/tracks`, {
        trackId: track._id,
      });
      setPlaylists((v) => v.map((x) => (x._id === targetId ? data : x)));
      notify(`Added "${track.title}" to playlist`);
      return data;
    } catch (e) {
      notify(e.response?.data?.message || "Could not add track to playlist");
    }
  };
  const createAndOpen = async () => {
    const data = await create();
    if (data) nav("/playlist/" + data._id);
  };
  const play = (t, list = tracks) => p.playTrack(t, list.length ? list : [t]);
  const results = useMemo(
    () =>
      tracks.filter((t) =>
        (t.title + " " + t.artist + " " + t.album + " " + t.genre)
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [tracks, query],
  );
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <Waves /> wave<span>.</span>
        </div>
        <nav>
          <NavLink to="/" end>
            <HomeIcon />
            Home
          </NavLink>
          <NavLink to="/search">
            <Search />
            Search
          </NavLink>
          <NavLink to="/library">
            <Library />
            Your Library
          </NavLink>
        </nav>
        <div className="rule" />
        <div className="collection-head">
          YOUR COLLECTION{" "}
          <button onClick={createAndOpen}>
            <Plus size={18} />
          </button>
        </div>
        <NavLink className="liked-link" to="/liked">
          <span>♥</span>Liked Songs
        </NavLink>
        <div className="playlist-links">
          {playlists.map((x) => (
            <NavLink key={x._id} to={"/playlist/" + x._id}>
              {x.name}
            </NavLink>
          ))}
        </div>
        <div className="side-bottom">
          {user ? (
            <>
              <div className="user">
                <span>{user.name[0].toUpperCase()}</span>
                <b>{user.name}</b>
              </div>
              <button onClick={logout}>
                <LogOut size={16} /> Log out
              </button>
            </>
          ) : (
            <button onClick={() => setModal(true)}>
              <LogIn size={16} /> Log in / Sign up
            </button>
          )}
        </div>
      </aside>
      <main>
        <header className="topbar">
          <div className="history">
            <button onClick={() => nav(-1)}>
              <ChevronLeft />
            </button>
            <button onClick={() => nav(1)}>
              <ChevronRight />
            </button>
          </div>
          <div className="top-search">
            <Search size={17} />
            <input
              placeholder="What do you want to listen to?"
              value={query}
              onFocus={() => nav("/search")}
              onChange={(e) => {
                setQuery(e.target.value);
                if (loc.pathname !== "/search") nav("/search");
              }}
            />
          </div>
          <div className="account">
            {user ? (
              <button className="avatar" onClick={logout}>
                {user.name[0].toUpperCase()}
              </button>
            ) : (
              <>
                <button className="signup" onClick={() => setModal(true)}>
                  Sign up
                </button>
                <button className="login" onClick={() => setModal(true)}>
                  Log in
                </button>
              </>
            )}
          </div>
        </header>
        <div className="content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  tracks={tracks}
                  play={play}
                  onGenre={(g) =>
                    nav("/genre/" + encodeURIComponent(g.toLowerCase()))
                  }
                  liked={liked}
                  onLike={like}
                  playlists={playlists}
                  onAddToPlaylist={addToPlaylist}
                />
              }
            />
            <Route
              path="/search"
              element={
                <>
                  <div className="eyebrow">DISCOVER SOMETHING NEW</div>
                  <h1>Search</h1>
                  <div className="big-search">
                    <Search />
                    <input
                      autoFocus
                      placeholder="Songs, artists, albums…"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                  <h2>
                    {query ? `Results (${results.length})` : "Browse all"}
                  </h2>
                  {query ? (
                    <div className="track-list">
                      {results.map((t, i) => (
                        <TrackRow
                          key={t._id}
                          track={t}
                          index={i}
                          list={results}
                          play={play}
                          liked={liked.some((x) => x._id === t._id)}
                          onLike={like}
                          playlists={playlists}
                          onAddToPlaylist={addToPlaylist}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="moods">
                      {moods.map((m) => (
                        <button
                          key={m.title}
                          className="mood"
                          style={{ background: m.color }}
                          onClick={() => nav("/genre/" + m.title.toLowerCase())}
                        >
                          <b>{m.title}</b>
                          <img src={m.image} alt="" />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              }
            />
            <Route
              path="/genre/:genre"
              element={
                <GenreView
                  tracks={tracks}
                  play={play}
                  liked={liked}
                  onLike={like}
                  playlists={playlists}
                  onAddToPlaylist={addToPlaylist}
                />
              }
            />
            <Route
              path="/library"
              element={
                <>
                  <div className="eyebrow">YOUR PERSONAL COLLECTION</div>
                  <h1>Your Library</h1>
                  <div className="library-grid">
                    <button onClick={() => nav("/liked")}>
                      <span>♥</span>
                      <b>Liked Songs</b>
                      <small>{liked.length} saved tracks</small>
                    </button>
                    {playlists.map((x) => (
                      <button
                        key={x._id}
                        onClick={() => nav("/playlist/" + x._id)}
                      >
                        <span>♫</span>
                        <b>{x.name}</b>
                        <small>{x.tracks?.length || 0} tracks</small>
                      </button>
                    ))}
                    <button onClick={createAndOpen}>
                      <span>＋</span>
                      <b>Create playlist</b>
                      <small>Make a collection of favourites</small>
                    </button>
                  </div>
                </>
              }
            />
            <Route
              path="/liked"
              element={
                <>
                  <div className="playlist-hero">
                    <div className="playlist-art">♥</div>
                    <div>
                      <div className="eyebrow">YOUR COLLECTION</div>
                      <h1>Liked Songs</h1>
                      <p>{liked.length} tracks you love</p>
                    </div>
                  </div>
                  <div className="track-list">
                    {liked.map((t, i) => (
                      <TrackRow
                        key={t._id}
                        track={t}
                        index={i}
                        list={liked}
                        play={play}
                        liked
                        onLike={like}
                        playlists={playlists}
                        onAddToPlaylist={addToPlaylist}
                      />
                    ))}
                  </div>
                </>
              }
            />
            <Route
              path="/playlist/:id"
              element={
                <PlaylistView
                  play={play}
                  tracks={tracks}
                  refresh={refresh}
                  notify={notify}
                  liked={liked}
                  onLike={like}
                  playlists={playlists}
                  onAddToPlaylist={addToPlaylist}
                />
              }
            />
          </Routes>
        </div>
      </main>
      <Player liked={liked} onLike={like} />
      {modal && <AuthModal close={() => setModal(false)} success={auth} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <Shell />
    </PlayerProvider>
  );
}
