
import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Search } from "lucide-react";
import SentenceCard from "../components/SentenceCard";
import { sentenceCategories, sentences } from "../data/sentences";
import "./DailySentences.css";

export default function DailySentences() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [showFavs, setShowFavs] = useState(false);

  const favorites = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("se7_favorites")) || [];
    } catch {
      return [];
    }
  }, [showFavs]);

  const filtered = sentences.filter((s) => {
    const q = query.toLowerCase();

    const matchQuery =
      !q ||
      s.en.toLowerCase().includes(q) ||
      s.hi.includes(query);

    const matchCat = cat === "All" || s.category === cat;
    const matchFav = !showFavs || favorites.includes(s.id);

    return matchQuery && matchCat && matchFav;
  });

  return (
    <>
      <Helmet>
        <title>रोज़मर्रा के अंग्रेज़ी वाक्य | हिंदी से अंग्रेज़ी</title>
        <meta
          name="description"
          content="रोज़ इस्तेमाल होने वाले आसान अंग्रेज़ी वाक्य हिंदी अर्थ के साथ सीखें और अभ्यास करें।"
        />
      </Helmet>

      <main className="daily-page">

        <section className="daily-hero">
          <div className="daily-container">
            <span className="daily-label">रोज़ाना अंग्रेज़ी सीखें</span>

            <h1>रोज़ बोले जाने वाले अंग्रेज़ी वाक्य</h1>

            <p>
              घर, स्कूल, कॉलेज, बाज़ार और रोज़मर्रा की ज़िंदगी में
              बोले जाने वाले वाक्य हिंदी अर्थ के साथ सीखें।
            </p>

            <div className="daily-hero-note">
              <span>आसान वाक्य</span>
              <span>हिंदी अर्थ</span>
              <span>रोज़ अभ्यास</span>
            </div>
          </div>
        </section>

        <section className="daily-content">
          <div className="daily-container">

            <div className="daily-heading">
              <h2>अपने काम के वाक्य खोजें</h2>
              <p>नीचे दिए गए विषय को चुनें या कोई वाक्य खोजें।</p>
            </div>

            <div className="daily-toolbar">

              <div className="daily-search">
                <Search size={19} />

                <input
                  type="text"
                  placeholder="हिंदी या अंग्रेज़ी में खोजें..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="daily-filters">
                <button
                  className={`daily-filter ${
                    cat === "All" ? "daily-filter-active" : ""
                  }`}
                  onClick={() => setCat("All")}
                >
                  सभी वाक्य
                </button>

                {sentenceCategories
                  .filter((c) => c !== "All")
                  .map((c) => (
                    <button
                      key={c}
                      className={`daily-filter ${
                        cat === c ? "daily-filter-active" : ""
                      }`}
                      onClick={() => setCat(c)}
                    >
                      {c}
                    </button>
                  ))}

                <button
                  className={`daily-filter daily-fav-filter ${
                    showFavs ? "daily-filter-active" : ""
                  }`}
                  onClick={() => setShowFavs((v) => !v)}
                >
                  {showFavs ? "सभी वाक्य दिखाएँ" : "पसंदीदा वाक्य"}
                </button>
              </div>

            </div>

            <div className="daily-result-info">
              <span>
                कुल वाक्य: <strong>{filtered.length}</strong>
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="daily-empty">
                <h3>कोई वाक्य नहीं मिला।</h3>
                <p>दूसरा शब्द लिखकर या कोई अन्य विषय चुनकर देखें।</p>
              </div>
            ) : (
              <div className="daily-sentence-grid">
                {filtered.map((s) => (
                  <SentenceCard key={s.id} item={s} />
                ))}
              </div>
            )}

          </div>
        </section>

      </main>
    </>
  );
}
