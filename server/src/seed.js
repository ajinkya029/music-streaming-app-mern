import Track from "./models/Track.js";

const coverUrls = [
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
  ["Weightless", "Marconi Union", "Ambient Transmissions Vol. 2", "Chill"],
  ["Sunset Lover", "Petit Biscuit", "Presence", "Electronic"],
  ["The Nights", "Avicii", "The Days / Nights", "Dance"],
  ["Electric Feel", "MGMT", "Oracular Spectacular", "Indie"],
  ["Ocean Drive", "Duke Dumont", "Ocean Drive", "House"],
  ["Bloom", "The Paper Kites", "States", "Indie"],
];

export async function seedDemoTracks() {
  const count = await Track.countDocuments();
  if (count > 0) return;
  await Track.insertMany(
    rows.map((r, i) => ({
      title: r[0],
      artist: r[1],
      album: r[2],
      genre: r[3],
      coverUrl: coverUrls[i],
      audioUrl: `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${i + 1}.mp3`,
    })),
  );
  console.log("Inserted 8 demo tracks");
}
