import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "How confident are you when choosing not to settle for the very first idea?",
    subtitle:
      "This helps us understand your starting level and inventory of inventive confidence in innovation.",
    options: [
      "😟 Not confident",
      "🙂 Slightly confident",
      "😐 Moderately confident",
      "😊 Very confident",
      "🚀 Extremely confident",
    ],
  },
  {
    question: "How would you rate your current domain knowledge?",
    subtitle: "There are no wrong answers.",
    options: [
      "🌱 Beginner",
      "📚 Basic understanding",
      "🧠 Intermediate",
      "🚀 Advanced",
      "🏆 Expert",
    ],
  },
  {
    question: "How often do you actively think about your electronic decisions?",
    subtitle:
      "Consider reading, watching, listening, and creating.",
    options: [
      "Never",
      "Rarely",
      "Sometimes",
      "Often",
      "Almost always",
    ],
  },
  {
    question: "How interested are you in improving your digitized skills?",
    subtitle:
      "This helps us measure your motivation to learn more about finance.",
    options: [
      "😴 Not interested",
      "🙂 Slightly interested",
      "😐 Somewhat interested",
      "😊 Very interested",
      "🔥 Extremely interested",
    ],
  },
  {
    question: "Would competition make learning technologically more engaging for you?",
    subtitle:
      "Imagine competing with friends through challenges and leaderboards.",
    options: [
      "😐 Not at all",
      "🙂 A little",
      "🏁 Somewhat",
      "🔥 Very much",
      "🏆 Absolutely",
    ],
  },
  {
    question: "Which learning experience would you be most likely to use?",
    subtitle:
      "Choose the format that sounds the most engaging.",
    options: [
      "🎮 Games & challenges",
      "🏆 Competitions & leaderboards",
      "🧩 Interactive scenarios",
      "📖 Short lessons",
      "💡 Real-life simulations",
    ],
  },
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  const selectAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (!selectedAnswer) return;

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  const isLastQuestion =
    currentQuestion === questions.length - 1;

  return (
    <div className="flex flex-col items-center justify-center w-screen min-h-screen bg-[#0B1020]">
      <section className="w-full max-w-[700px] px-6 py-8">

        {/* Header */}
        <div className="flex items-center mb-[18px]">
          <span className="text-[28px] mr-2">
            💰
          </span>

          <h1 className="flex-1 text-[22px] font-extrabold text-white">
            FraserHacks '27&#x203C;&#xFE0F;
          </h1>

          <span className="text-sm font-semibold text-[#8E9AAF]">
            {currentQuestion + 1} / {questions.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-[7px] mb-[45px] overflow-hidden rounded-[10px] bg-[#20283D]">
          <div
            className="h-full rounded-[10px] bg-[#3ecf8e] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question */}
        <div className="mb-[30px]">
          <h2 className="mb-2 text-2xl font-bold text-white">
            {question.question}
          </h2>

          <p className="text-base text-[#8E9AAF]">
            {question.subtitle}
          </p>
        </div>

        {/* Options */}
        <div className="mb-[30px]">
          {question.options.map((option) => {
            const isSelected = selectedAnswer === option;

            return (
              <button
                key={option}
                onClick={() => selectAnswer(option)}
                className={`
                  w-full
                  mb-3
                  p-[18px]
                  rounded-xl
                  border
                  flex
                  items-center
                  text-left
                  transition-all
                  duration-150
                  ${
                    isSelected
                      ? "border-[#3ecf8e] bg-[#1C2E4A]"
                      : "border-[#20283D] bg-[#161F38] hover:border-[#3ecf8e]/50"
                  }
                  active:opacity-90
                `}
              >
                <span
                  className={`
                    flex-1
                    text-base
                    ${
                      isSelected
                        ? "font-bold text-[#3ecf8e]"
                        : "font-medium text-white"
                    }
                  `}
                >
                  {option}
                </span>

                {/* Check Circle */}
                {isSelected && (
                  <span className="flex items-center justify-center w-[22px] h-[22px] ml-3 rounded-full bg-[#3ecf8e]">
                    <span className="text-xs font-bold text-[#0B1020]">
                      ✓
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-2">
          {currentQuestion > 0 ? (
            <button
              onClick={previousQuestion}
              className="py-3 text-base font-semibold text-[#8E9AAF] hover:text-white"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={nextQuestion}
            disabled={!selectedAnswer || isLastQuestion}
            className={`
              px-8
              py-3.5
              rounded-xl
              text-base
              font-bold
              transition-all
              ${
                !selectedAnswer || isLastQuestion
                  ? "bg-[#20283D] text-[#8E9AAF] opacity-50 cursor-not-allowed"
                  : "bg-[#3ecf8e] text-[#0B1020] hover:opacity-90"
              }
            `}
          >
            {isLastQuestion ? "Finished" : "Continue"}
          </button>
        </div>

      </section>
    </div>
  );
}

export default App;