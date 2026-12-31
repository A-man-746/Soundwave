async function search(term, limit, country) {
  const params = new URLSearchParams({ term, media: "music", entity: "song", country, limit });
  const res = await fetch(`https://itunes.apple.com/search?${params}`);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  const data = await res.json();
  console.log(country, "store se mile:", data.resultCount);
  return data.results.filter((item) => item.previewUrl);
}

export async function getSongs(term, limit) {
  let results = await search(term, limit, "IN");

  if (results.length === 0) {
    results = await search(term, limit, "US");
  }

  return results.map((item) => ({
    id: item.trackId,
    title: item.trackName,
    artist: item.artistName,
    cover: item.artworkUrl100.replace("100x100", "600x600"),
    src: item.previewUrl,
    link: item.trackViewUrl,
  }));
}