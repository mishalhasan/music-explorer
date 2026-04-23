require("dotenv").config();

async function searchTracks(query) {
  try {
    const URL = `https://itunes.apple.com/search?term=${query}&media=music&limit=10`;
    const response = await fetch(URL);

    if (response.status === 429) {
      throw new Error("Rate limit exceeded. Please wait and try again.");
    }

    if (!response.ok) {
      throw new Error(`Music search failed: ${response.status}`);
    }

    const data = await response.json();
    //console.log(data);

    const tracks = [];
    for (const track of data.results) {
      tracks.push({
        id: String(track.trackId),
        name: track.trackName,
        artist: track.artistName || "Unknown Artist",
        album: track.collectionName || "Unknown Album",
        preview_url: track.previewUrl || null,
        image: track.artworkUrl100 || "IMG Unavailable",
      });
    }
    return tracks;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

module.exports = searchTracks;
