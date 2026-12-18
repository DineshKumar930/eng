import { Helmet } from "react-helmet-async";
import Quiz from "../components/Quiz";
import "./Practice.css";

export default function Practice() {
  return (
    <>
      <Helmet>
        <title>English Practice & Quiz — Speak English in 7 Days</title>
        <meta name="description" content="Practice spoken English with interactive quizzes on translation, grammar, word order and everyday sentences." />
      </Helmet>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">Practice</span>
          <h1>Practice & Quiz</h1>
          <p>Test your understanding with instant feedback and clear explanations after every answer.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Quiz />
        </div>
      </section>
    </>
  );
}