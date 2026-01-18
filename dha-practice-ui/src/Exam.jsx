import { useEffect, useState } from "react";

export default function Exam({ questions, onFinish }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(120 * 60); // 120 minutes
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;

    if (timeLeft <= 0) {
      submitExam();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, finished]);

  const selectOption = (index) => {
    const copy = [...answers];
    copy[current] = index;
    setAnswers(copy);
  };

  const submitExam = () => {
    setFinished(true);

    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });

    const percentage = Math.round((score / questions.length) * 100);

    onFinish({
      score,
      total: questions.length,
      percentage,
      answers,
      questions
    });
  };

  const q = questions[current];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="exam-box">
      <h2>⏱ Time Left: {minutes}:{seconds.toString().padStart(2, "0")}</h2>

      <p>Question {current + 1} / {questions.length}</p>

      <h3>{q.question}</h3>

      {q.options.map((opt, i) => (
        <label key={i} className="option">
          <input
            type="radio"
            checked={answers[current] === i}
            onChange={() => selectOption(i)}
          />
          {opt}
        </label>
      ))}

      <div className="nav-buttons">
        {current < questions.length - 1 && (
          <button onClick={() => setCurrent(current + 1)}>
            Next
          </button>
        )}

        {/* 🔴 FINISH NOW BUTTON */}
        <button
          onClick={submitExam}
          style={{ marginLeft: "10px", background: "#d9534f", color: "#fff" }}
        >
          Finish Now
        </button>
      </div>
    </div>
  );
}
