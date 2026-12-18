
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Lightbulb,
  MessageCircle,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Languages,
} from "lucide-react";

import { days, getDayById } from "../data/days";
import confusions, { getConfusionBySlug } from "../data/confusions";
import "./LessonDetail.css";

/* =========================
   DAY LESSON DETAIL
========================= */

export function DayLessonDetail() {
  const { dayId } = useParams();
  const navigate = useNavigate();
  const day = getDayById(dayId);

  if (!day) {
    return (
      <section className="section">
        <div className="container not-found">
          <h2>Lesson not found</h2>
          <Link to="/7-day-challenge" className="btn btn-primary">
            Back to 7-Day Challenge
          </Link>
        </div>
      </section>
    );
  }

  const currentIndex = days.findIndex((d) => d.id === day.id);
  const prev = days[currentIndex - 1];
  const next = days[currentIndex + 1];

  return (
    <>
      <Helmet>
        <title>
          {`Day ${day.number}: ${day.title} — Speak English in 7 Days`}
        </title>
        <meta name="description" content={day.description} />
      </Helmet>

      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">
            Day {day.number} · {day.duration}
          </span>
          <h1>{day.title}</h1>
          <p>{day.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container lesson-layout">
          <motion.div
            className="lesson-content"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2>Learning Goals</h2>

            <ul className="lesson-goals">
              {day.goals.map((g, i) => (
                <li key={i}>{g}</li>
              ))}
            </ul>

            <h2>Real-Life Examples</h2>

            <div className="lesson-examples">
              {day.examples.map((ex, i) => (
                <div key={i} className="lesson-example">
                  <p className="lesson-example__hi">{ex.hi}</p>
                  <p className="lesson-example__en">{ex.en}</p>
                </div>
              ))}
            </div>

            <div className="lesson-note">
              <strong>Practice tip:</strong> Say every example out loud 3
              times. Speed comes from repetition, not from memorizing rules.
            </div>

            <div className="lesson-nav">
              {prev ? (
                <button
                  className="btn btn-ghost"
                  onClick={() =>
                    navigate(`/7-day-challenge/${prev.id}`)
                  }
                >
                  <ArrowLeft size={16} />
                  Day {prev.number}
                </button>
              ) : (
                <span />
              )}

              {next ? (
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    navigate(`/7-day-challenge/${next.id}`)
                  }
                >
                  Day {next.number}
                  <ArrowRight size={16} />
                </button>
              ) : (
                <Link to="/practice" className="btn btn-accent">
                  Take the Final Quiz
                  <ArrowRight size={16} />
                </Link>
              )}
            </div>
          </motion.div>

          <aside className="lesson-sidebar">
            <h3>All 7 Days</h3>

            <ul className="lesson-sidebar__list">
              {days.map((d) => (
                <li key={d.id}>
                  <Link
                    to={`/7-day-challenge/${d.id}`}
                    className={`lesson-sidebar__link ${
                      d.id === day.id ? "active" : ""
                    }`}
                  >
                    <span>Day {d.number}</span>
                    {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}


/* =========================
   ENGLISH CONFUSION DETAIL
========================= */


export function ConfusionDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const c = getConfusionBySlug(slug);

  if (!c) {
    return (
      <section className="section">
        <div className="container not-found">
          <h2>Lesson नहीं मिला</h2>
          <Link to="/english-confusions" className="btn btn-primary">
            सभी Words देखें
          </Link>
        </div>
      </section>
    );
  }

  const currentIndex = confusions.findIndex(
    (x) => x.slug === c.slug
  );

  const prev = confusions[currentIndex - 1];
  const next = confusions[currentIndex + 1];

  return (
    <>
      <Helmet>
        <title>{c.title} का प्रयोग कहाँ-कहाँ होता है? | Speak English</title>
        <meta
          name="description"
          content={`${c.title} के अलग-अलग प्रयोग आसान हिंदी में उदाहरणों के साथ सीखें।`}
        />
      </Helmet>

      <main className="simple-confusion">

        <div className="simple-confusion-container">

          <Link
            to="/english-confusions"
            className="simple-back"
          >
            <ArrowLeft size={17} />
            सभी English Confusions
          </Link>

          <header className="simple-confusion-header">
            <span>EVERYDAY ENGLISH</span>
            <h1>{c.title}</h1>
            <h2>{c.question}</h2>
            <p>{c.intro}</p>
          </header>

          <section className="simple-meaning">
            <h3>आसान हिंदी में समझिए</h3>
            <p>{c.hindiMeaning}</p>
          </section>

          <section className="simple-uses">

            <h2>{c.title} का प्रयोग कहाँ-कहाँ होता है?</h2>

            <p className="simple-subtitle">
              नीचे हर प्रयोग को उदाहरण के साथ समझिए।
            </p>

            {c.uses.map((use, index) => (
              <article className="simple-use-card" key={index}>

                <div className="simple-use-number">
                  {index + 1}
                </div>

                <div className="simple-use-body">

                  <h3>{use.label}</h3>

                  {use.rule && (
                    <div className="simple-rule">
                      <strong>नियम:</strong> {use.rule}
                    </div>
                  )}

                  <div className="simple-example">
                    <span>English</span>
                    <p>{use.sentence}</p>
                  </div>

                  {use.hindi && (
                    <div className="simple-hindi">
                      <span>Hindi Meaning</span>
                      <p>{use.hindi}</p>
                    </div>
                  )}

                  {use.explanation && (
                    <p className="simple-explanation">
                      {use.explanation}
                    </p>
                  )}

                  {use.moreExamples?.map((example, i) => (
                    <div className="simple-extra-example" key={i}>
                      <p>{example.en}</p>
                      <span>{example.hi}</span>
                    </div>
                  ))}

                </div>
              </article>
            ))}

          </section>

          {c.subjectRules?.length > 0 && (
            <section className="simple-subject-section">
              <h2>किसके साथ कैसे प्रयोग करें?</h2>

              <p className="simple-subtitle">
                I, You, He, She, We और They के साथ नियम समझिए।
              </p>

              {c.subjectRules.map((item, index) => (
                <div className="simple-subject-card" key={index}>
                  <strong>{item.subject}</strong>
                  <p>{item.rule}</p>
                  <span>{item.example}</span>
                  <small>{item.hindi}</small>
                </div>
              ))}
            </section>
          )}

          {c.mistakes?.length > 0 && (
            <section className="simple-mistakes">
              <h2>ये गलतियाँ मत करना</h2>

              {c.mistakes.map((item, index) => (
                <div key={index}>
                  {item}
                </div>
              ))}
            </section>
          )}

          <section className="simple-practice">
            <h2>अब आपकी बारी – Practice करें</h2>

            <p>
              {c.practiceInstruction ||
                `अब ${c.title} का प्रयोग करके खुद तीन English sentences बनाइए।`}
            </p>

            {c.questions?.map((q, index) => (
              <div className="simple-question" key={index}>
                <strong>प्रश्न {index + 1}.</strong>
                <p>{q.question}</p>
                {q.answer && (
                  <details>
                    <summary>सही उत्तर देखें</summary>
                    <p>{q.answer}</p>
                  </details>
                )}
              </div>
            ))}
          </section>

          <div className="simple-navigation">
            {prev ? (
              <button
                onClick={() =>
                  navigate(`/english-confusions/${prev.slug}`)
                }
              >
                <ArrowLeft size={16} />
                {prev.title}
              </button>
            ) : <span />}

            {next ? (
              <button
                onClick={() =>
                  navigate(`/english-confusions/${next.slug}`)
                }
              >
                {next.title}
                <ArrowRight size={16} />
              </button>
            ) : (
              <Link to="/english-confusions">
                सभी Words देखें
                <ArrowRight size={16} />
              </Link>
            )}
          </div>

        </div>
      </main>
    </>
  );
}

