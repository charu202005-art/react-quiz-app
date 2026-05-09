import { useState } from "react";

function App() {
  const quizData = {
    General: [
      {
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Chennai", "Kolkata"],
        answer: "Delhi",
      },
      {
        question: "2 + 2 = ?",
        options: ["3", "4", "5", "6"],
        answer: "4",
      },
    ],

    React: [
      {
        question: "Which language is used in React?",
        options: ["Python", "Java", "JavaScript", "C++"],
        answer: "JavaScript",
      },
      {
        question: "React is developed by?",
        options: ["Google", "Facebook", "Microsoft", "Apple"],
        answer: "Facebook",
      },
    ],

    Science: [
      {
        question: "Water chemical formula?",
        options: ["H2O", "CO2", "O2", "NaCl"],
        answer: "H2O",
      },
      {
        question: "Red Planet?",
        options: ["Earth", "Mars", "Venus", "Jupiter"],
        answer: "Mars",
      },
    ],
  };

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleAnswer = (option) => {
    const questions = quizData[selectedCategory];
    const correctAnswer = questions[currentQuestion].answer;

    if (option === correctAnswer) {
      setScore(score + 1);
      setFeedback("✅ Correct Answer");
    } else {
      setFeedback(`❌ Correct Answer: ${correctAnswer}`);
    }

    setTimeout(() => {
      setFeedback("");

      const nextQuestion = currentQuestion + 1;

      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setSelectedCategory(null);
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  if (!selectedCategory) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h1 style={styles.title}>🎯 Quiz Master</h1>

          <p style={styles.subtitle}>Choose Your Category</p>

          {Object.keys(quizData).map((category) => (
            <button
              key={category}
              style={styles.button}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const questions = quizData[selectedCategory];

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🔥 {selectedCategory} Quiz</h1>

        {showScore ? (
          <div>
            {score === questions.length ? (
              <div>
                <h1 style={styles.congrats}>
                  🎉 Congratulations! 🎉
                </h1>

                <h2 style={styles.emoji}>
                  🏆 😍 🚀 🎊
                </h2>

                <h2 style={styles.score}>
                  Perfect Score: {score} / {questions.length}
                </h2>
              </div>
            ) : score === 0 ? (
              <div>
                <h2 style={styles.score}>
                  😢 Your Score: 0 / {questions.length}
                </h2>

                <p>Better luck next time!</p>
              </div>
            ) : (
              <h2 style={styles.score}>
                Your Score: {score} / {questions.length}
              </h2>
            )}

            <button
              style={styles.restartBtn}
              onClick={restartQuiz}
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <h2 style={styles.question}>
              {questions[currentQuestion].question}
            </h2>

            <p style={styles.feedback}>{feedback}</p>

            {questions[currentQuestion].options.map(
              (option, index) => (
                <button
                  key={index}
                  style={styles.optionBtn}
                  onClick={() => handleAnswer(option)}
                >
                  {option}
                </button>
              )
            )}

            <p style={styles.progress}>
              Question {currentQuestion + 1} /{" "}
              {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #667eea, #205454)",
    fontFamily: "Arial",
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },

  title: {
    marginBottom: "10px",
    color: "#333",
  },

  subtitle: {
    color: "#666",
    marginBottom: "20px",
  },

  question: {
    color: "#222",
    marginBottom: "20px",
  },

  button: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    border: "none",
    borderRadius: "10px",
    background: "#08144b",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },

  optionBtn: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    border: "none",
    borderRadius: "10px",
    background: "#764ba2",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },

  restartBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    background: "#ff4b5c",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "20px",
  },

  feedback: {
    fontWeight: "bold",
    minHeight: "25px",
  },

  score: {
    color: "#333",
  },

  progress: {
    marginTop: "20px",
    color: "#666",
  },

  congrats: {
    color: "#28a745",
    marginBottom: "10px",
  },

  emoji: {
    fontSize: "35px",
    marginBottom: "15px",
  },
};

export default App;