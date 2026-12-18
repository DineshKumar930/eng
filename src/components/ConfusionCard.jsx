
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./ConfusionCard.css";

const categoryNames = {
  Verbs: "क्रिया वाले शब्द",
  Modals: "सहायक क्रियाएँ",
  Adverbs: "शब्दों के विशेष प्रयोग",
  Prepositions: "संबंध बताने वाले शब्द",
};

export default function ConfusionCard({ item }) {
  return (
    <article className="confusion-card">
      <div className="confusion-card__top">
        <span className="confusion-card__category">
          {categoryNames[item.category] || item.category}
        </span>
        <span className="confusion-card__word">
          {item.title}
        </span>
      </div>

      <h3>{item.question}</h3>

      <p className="confusion-card__description">
        {item.intro
          ? item.intro
          : "इस शब्द का सही प्रयोग आसान उदाहरणों से सीखें।"}
      </p>

      <div className="confusion-card__example">
        <span>उदाहरण</span>
        <p>{item.example}</p>
      </div>

      <Link
        to={`/english-confusions/${item.slug}`}
        className="confusion-card__link"
      >
        पूरा पाठ पढ़ें
        <ArrowRight size={16} />
      </Link>
    </article>
  );
}
