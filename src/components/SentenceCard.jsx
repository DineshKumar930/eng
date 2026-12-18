import { useEffect, useState } from "react";
import { Copy, Heart, Check } from "lucide-react";
import "./SentenceCard.css";

const FAV_KEY = "se7_favorites";

function getFavs() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
  catch { return []; }
}

export default function SentenceCard({ item }) {
  const [copied, setCopied] = useState(false);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setFav(getFavs().includes(item.id));
  }, [item.id]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.en);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* ignore */ }
  };

  const toggleFav = () => {
    const favs = getFavs();
    const next = favs.includes(item.id)
      ? favs.filter((id) => id !== item.id)
      : [...favs, item.id];
    localStorage.setItem(FAV_KEY, JSON.stringify(next));
    setFav(next.includes(item.id));
  };

  return (
    <article className="sentence-card">
      <div className="sentence-card__head">
        <span className="sentence-card__cat">{item.category}</span>
        <button
          className={`sentence-card__fav ${fav ? "active" : ""}`}
          onClick={toggleFav}
          aria-label={fav ? "Remove favourite" : "Add favourite"}
        >
          <Heart size={16} fill={fav ? "#FF8A3D" : "none"} color={fav ? "#FF8A3D" : "currentColor"} />
        </button>
      </div>
      <p className="sentence-card__hi">{item.hi}</p>
      <p className="sentence-card__en">{item.en}</p>
      {item.pron && <p className="sentence-card__pron">🔊 {item.pron}</p>}
      <button className="sentence-card__copy" onClick={copy}>
        {copied ? <><Check size={15} /> Copied!</> : <><Copy size={15} /> Copy English Sentence</>}
      </button>
    </article>
  );
}