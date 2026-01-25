export default function Result({ result }) {
  const passMark = 60;
  const passed = result.percentage >= passMark;

  // Show only answered questions
  const answeredQuestions = result.questions
    .map((q, i) => ({
      question: q,
      userAnswer: result.answers[i],
      index: i
    }))
    .filter(item => item.userAnswer !== undefined);

  return (
    <div className="result">
      <h2 style={{ color: passed ? "green" : "red" }}>
        {passed ? "✅ PASSED" : "❌ FAILED"}
      </h2>

      <p><strong>Score:</strong> {result.score} / {result.total}</p>
      <p><strong>Percentage:</strong> {result.percentage}%</p>
      <p><strong>Pass Mark:</strong> {passMark}%</p>
      <p><strong>Questions Answered:</strong> {answeredQuestions.length}</p>

      <hr />

      {answeredQuestions.map(({ question, userAnswer, index }) => {
        const isCorrect = userAnswer === question.answer;

        return (
          <div
            key={index}
            className="review"
            style={{
              borderLeft: `5px solid ${isCorrect ? "green" : "red"}`,
              paddingLeft: "10px",
              marginBottom: "15px"
            }}
          >
            <p><strong>Q{index + 1}:</strong> {question.question}</p>

            <p
              style={{
                color: isCorrect ? "green" : "red",
                fontWeight: "bold"
              }}
            >
              Your answer: {question.options[userAnswer]}
            </p>

            {!isCorrect && (
              <p style={{ color: "green", fontWeight: "bold" }}>
                Correct answer: {question.options[question.answer]}
              </p>
            )}

            {/* ✅ EXPLANATION ADDED — NOTHING ELSE CHANGED */}
            {question.explanation && (
              <p style={{ marginTop: "6px", fontStyle: "italic" }}>
                <strong>Explanation:</strong> {question.explanation}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
