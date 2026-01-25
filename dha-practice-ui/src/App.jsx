import { useState } from "react";
import Exam from "./Exam";
import Result from "./Result";
import allQuestions from "./data/allQuestions.json";
import { getMockExam } from "./utils/getMockExam";

export default function App() {
  const [result, setResult] = useState(null);
  const [examQuestions] = useState(getMockExam(allQuestions, 100));

  return (
    <div className="container">
      <h1>DHA Full Mock Exam</h1>
      {!result ? (
        <Exam questions={examQuestions} onFinish={setResult} />
      ) : (
        <Result result={result} />
      )}
    </div>
  );
}
