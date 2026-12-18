import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { Clock, ArrowRight } from "lucide-react";
import "./DayCard.css";

export default function DayCard({ day, index }) {
  const Icon = Icons[day.icon] || Icons.Star;
  return (
    <motion.article
      className="day-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <div className="day-card__top">
        <span className="day-card__badge">Day {day.number}</span>
        <span className="day-card__icon"><Icon size={22} /></span>
      </div>
      <h3 className="day-card__title">{day.title}</h3>
      <p className="day-card__short">{day.short}</p>
      <div className="day-card__meta">
        <Clock size={15} /> {day.duration}
      </div>
      <Link to={`/7-day-challenge/${day.id}`} className="day-card__cta">
        Explore Lesson <ArrowRight size={16} />
      </Link>
    </motion.article>
  );
}