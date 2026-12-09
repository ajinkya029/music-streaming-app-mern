const pics = [
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&q=85",
  "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500&q=85",
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500&q=85",
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&q=85",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500&q=85",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&q=85",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=85",
  "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500&q=85",
];
const rows = [
  ["Midnight City", "M83", "Hurry Up, We’re Dreaming", "Electronic"],
  ["Golden Hour", "JVKE", "this is what ____ feels like", "Pop"],
  ["Weightless", "Marconi Union", "Ambient Transmissions Vol. 2", "Ambient"],
  ["Sunset Lover", "Petit Biscuit", "Presence", "Electronic"],
  ["The Nights", "Avicii", "The Days / Nights", "Dance"],
  ["Electric Feel", "MGMT", "Oracular Spectacular", "Indie"],
  ["Ocean Drive", "Duke Dumont", "Ocean Drive", "House"],
  ["Bloom", "The Paper Kites", "States", "Indie"],
];
export const demoTracks = rows.map((r, i) => ({
  _id: `demo-${i}`,
  title: r[0],
  artist: r[1],
  album: r[2],
  genre: r[3],
  coverUrl: pics[i],
  audioUrl: `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${i + 1}.mp3`,
}));
export const moods = [
  {
    title: "Chill",
    color: "linear-gradient(135deg,#176b55,#0d3027)",
    image: pics[2],
  },
  {
    title: "Pop",
    color: "linear-gradient(135deg,#a24a87,#4c214a)",
    image: pics[1],
  },
  {
    title: "Electronic",
    color: "linear-gradient(135deg,#235f9d,#172b51)",
    image: pics[0],
  },
  {
    title: "Indie",
    color: "linear-gradient(135deg,#a15d2c,#4a2a20)",
    image: pics[7],
  },
];
