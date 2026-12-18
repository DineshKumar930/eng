import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import { quizQuestions } from "../data/quizzes";
import "./Quiz.css";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = quizQuestions.length;
  const q = quizQuestions[index];
  const progress = useMemo(() => ((index + (selected !== null ? 1 : 0)) / total) * 100, [index, selected, total]);

  const choose = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 === total) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / total) * 100);
    return (
      <div className="quiz quiz--done">
        <h3>Quiz Complete!</h3>
        <div className="quiz__score">
          <span className="quiz__score-num">{score}</span>
          <span className="quiz__score-den">/ {total}</span>
        </div>
        <p>
          {percent >= 80 ? "Excellent! You are ready for the next level." : "Good effort! Review the explanations and try again."}
        </p>
        <button className="btn btn-primary" onClick={restart}>
          <RotateCcw size={16} /> Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz__top">
        <span>Question {index + 1} of {total}</span>
        <span>Score: {score}</span>
      </div>
      <div className="quiz__progress">
        <div className="quiz__progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <h3 className="quiz__question">{q.question}</h3>

      <div className="quiz__options">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correctIndex;
          const isSelected = selected === i;
          let cls = "quiz__option";
          if (selected !== null) {
            if (isCorrect) cls += " correct";
            else if (isSelected) cls += " wrong";
          }
          return (
            <button
              key={i}
              className={cls}
              onClick={() => choose(i)}
              disabled={selected !== null}
            >
              <span className="quiz__option-key">{String.fromCharCode(65 + i)}</span>
              <span>{opt}</span>
              {selected !== null && isCorrect && <CheckCircle2 size={18} />}
              {selected !== null && isSelected && !isCorrect && <XCircle size={18} />}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className={`quiz__feedback ${selected === q.correctIndex ? "ok" : "bad"}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <strong>{selected === q.correctIndex ? "Correct!" : "Not quite."}</strong>
            <p>{q.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="btn btn-primary quiz__next"
        onClick={next}
        disabled={selected === null}
      >
        {index + 1 === total ? "Finish Quiz" : "Next Question"}
      </button>
    </div>
  );
}