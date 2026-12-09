import { createContext, useContext, useEffect, useRef, useState } from "react";
const C = createContext(null);
export const usePlayer = () => useContext(C);
export function PlayerProvider({ children }) {
  const audio = useRef(null),
    [current, setCurrent] = useState(null),
    [queue, setQueue] = useState([]),
    [playing, setPlaying] = useState(false),
    [time, setTime] = useState(0),
    [duration, setDuration] = useState(0),
    [volume, setVolume] = useState(0.75),
    [shuffle, setShuffle] = useState(false),
    [repeat, setRepeat] = useState(false);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const t = () => setTime(a.currentTime || 0),
      m = () => setDuration(a.duration || 0),
      e = () => {
        if (repeat) {
          a.currentTime = 0;
          a.play();
        } else next();
      };
    a.addEventListener("timeupdate", t);
    a.addEventListener("loadedmetadata", m);
    a.addEventListener("ended", e);
    return () => {
      a.removeEventListener("timeupdate", t);
      a.removeEventListener("loadedmetadata", m);
      a.removeEventListener("ended", e);
    };
  }, [repeat, queue, current]);
  useEffect(() => {
    if (audio.current) audio.current.volume = volume;
  }, [volume]);
  const playTrack = (track, list = []) => {
    setQueue(list.length ? list : [track]);
    setCurrent(track);
    setTime(0);
    setPlaying(true);
    setTimeout(() => audio.current?.play().catch(() => setPlaying(false)), 0);
  };
  const toggle = () => {
    if (!current) return;
    if (playing) {
      audio.current?.pause();
      setPlaying(false);
    } else
      audio.current
        ?.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
  };
  const move = (dir) => {
    if (!queue.length) return;
    const i = queue.findIndex((t) => t._id === current?._id),
      n = shuffle
        ? Math.floor(Math.random() * queue.length)
        : (i + dir + queue.length) % queue.length;
    setCurrent(queue[n]);
    setTime(0);
    setPlaying(true);
    setTimeout(() => audio.current?.play().catch(() => setPlaying(false)), 0);
  };
  const seek = (v) => {
    if (audio.current) audio.current.currentTime = v;
    setTime(v);
  };
  return (
    <C.Provider
      value={{
        current,
        queue,
        playing,
        time,
        duration,
        volume,
        shuffle,
        repeat,
        audio,
        playTrack,
        toggle,
        next: () => move(1),
        previous: () => {
          if (audio.current?.currentTime > 3) {
            audio.current.currentTime = 0;
            return;
          }
          move(-1);
        },
        seek,
        setVolume,
        setShuffle,
        setRepeat,
      }}
    >
      {children}
      <audio
        ref={audio}
        src={current?.audioUrl || ""}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </C.Provider>
  );
}
