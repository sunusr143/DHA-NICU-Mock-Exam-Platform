// Fisher-Yates Shuffle (TRUE random)
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getMockExam(questions, count = 100) {
  // Ensure uniqueness by index
  const uniqueQuestions = Array.from(
    new Map(questions.map(q => [q.question, q])).values()
  );

  const shuffled = shuffle(uniqueQuestions);
  return shuffled.slice(0, count);
}
