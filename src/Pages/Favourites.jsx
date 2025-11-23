import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import VideoPlayer from "../components/VideoPlayer";

export default function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("favorites") || "[]"); } catch { return []; }
  });
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  function toggleFav(movie) {
    const exists = favorites.some((f) => (f.id && f.id === movie.id) || f.title === movie.title);
    const next = exists ? favorites.filter((f) => !(f.id === movie.id || f.title === movie.title)) : [movie, ...favorites];
    setFavorites(next);
    localStorage.setItem("favorites", JSON.stringify(next));
  }

  useEffect(() => {
    
    const onStorage = () => setFavorites(JSON.parse(localStorage.getItem("favorites") || "[]"));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <div className="page">
      <h2>Favorites</h2>
      {favorites.length === 0 ? <div className="empty">No favorites yet.</div> : null}

      <section className="grid">
        {favorites.map((m, i) => (
          <MovieCard
            key={m.id ?? `${m.title}-${i}`}
            movie={m}
            onSelect={(movie) => { setSelected(movie); setOpen(true); }}
            isFav={true}
            toggleFav={toggleFav}
          />
        ))}
      </section>

      <VideoPlayer open={open} onClose={() => setOpen(false)} title={selected?.title || ""} />
    </div>
  );
}
