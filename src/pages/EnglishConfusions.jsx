
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, BookOpen } from "lucide-react";
import confusions from "../data/confusions";
import "./EnglishConfusions.css";

export default function EnglishConfusions() {
  const [search, setSearch] = useState("");

  const filteredWords = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return confusions;

    return confusions.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.question?.toLowerCase().includes(query) ||
        item.intro?.toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <main className="confusion-page">
      <div className="confusion-container">

        <section className="confusion-heading">
          <span className="confusion-eyebrow">
            EVERYDAY ENGLISH CONFUSIONS
          </span>

          <h1>English Confusion Hub</h1>

          <p>
            रोज बोलचाल में इस्तेमाल होने वाले English words को
            सही situation में इस्तेमाल करना सीखें।
          </p>
        </section>

        <div className="confusion-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search English words..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search English words"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              Clear
            </button>
          )}
        </div>

        <div className="confusion-list-heading">
          <div>
            <h2>Explore English Words</h2>
            <p>
              Choose a word and understand its different uses.
            </p>
          </div>

          <span className="confusion-total">
            {filteredWords.length} Words
          </span>
        </div>

        <section className="confusion-grid">
          {filteredWords.length > 0 ? (
            filteredWords.map((item) => (
              <Link
                to={`/english-confusions/${item.slug}`}
                className="confusion-card"
                key={item.slug}
              >
                <div className="confusion-card-top">
                  <h3>{item.title}</h3>

                  <span className="confusion-card-icon">
                    <ArrowRight size={19} />
                  </span>
                </div>

                <p>
                  {item.question || item.intro}
                </p>

                <div className="confusion-card-bottom">
                  <span>
                    <BookOpen size={15} />
                    {item.uses?.length || 0} Uses
                  </span>

                  <span className="confusion-learn">
                    Learn More
                  </span>
                </div>
              </Link>
            ))
          ) : (
            <div className="confusion-empty">
              <Search size={30} />
              <h3>No word found</h3>
              <p>Try searching another English word.</p>
            </div>
          )}
        </section>

        <div className="confusion-note">
          <BookOpen size={19} />
          <p>
            Learn the meaning, understand the situation and
            practice using English words in daily conversations.
          </p>
        </div>

      </div>
    </main>
  );
}
