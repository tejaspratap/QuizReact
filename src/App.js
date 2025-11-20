import React, { useState, useEffect, useRef } from 'react';

const allQuestions = [
  { quiz: 'general', question: 'What is the capital of France?', options: ['Berlin', 'Paris', 'Madrid', 'Rome'], answer: 'Paris' },
  { quiz: 'general', question: 'Who painted the Mona Lisa?', options: ['Van Gogh', 'Da Vinci', 'Picasso', 'Michelangelo'], answer: 'Da Vinci' },
  { quiz: 'general', question: 'Which continent is Egypt in?', options: ['Africa', 'Asia', 'Europe', 'Australia'], answer: 'Africa' },
  { quiz: 'general', question: 'Largest ocean in the world?', options: ['Indian', 'Arctic', 'Atlantic', 'Pacific'], answer: 'Pacific' },
  { quiz: 'general', question: 'What is the smallest prime number?', options: ['2', '1', '3', '5'], answer: '2' },
  { quiz: 'general', question: 'Which country is known as the Land of Rising Sun?', options: ['China', 'Japan', 'Korea', 'Thailand'], answer: 'Japan' },
  { quiz: 'general', question: 'Tallest building in the world?', options: ['Shanghai Tower', 'Burj Khalifa', 'Eiffel Tower', 'One World Trade Center'], answer: 'Burj Khalifa' },
  { quiz: 'general', question: 'Currency of Germany?', options: ['Dollar', 'Euro', 'Pound', 'Yen'], answer: 'Euro' },
  { quiz: 'general', question: 'Fastest animal on land?', options: ['Cheetah', 'Lion', 'Tiger', 'Antelope'], answer: 'Cheetah' },
  { quiz: 'general', question: 'Which planet is called the Red Planet?', options: ['Mars', 'Venus', 'Saturn', 'Jupiter'], answer: 'Mars' },
  { quiz: 'tech', question: 'React is primarily used for?', options: ['Backend', 'Frontend', 'Database', 'Mobile Apps'], answer: 'Frontend' },
  { quiz: 'tech', question: 'Node.js is a runtime for which language?', options: ['Python', 'JavaScript', 'Java', 'C#'], answer: 'JavaScript' },
  { quiz: 'tech', question: "What does 'JSX' stand for?", options: ['JavaScript XML', 'Java Syntax Extension', 'JSXtreme', 'Java X'], answer: 'JavaScript XML' },
  { quiz: 'tech', question: 'Which hook lets you use state in functional components?', options: ['useReducer', 'useEffect', 'useState', 'useContext'], answer: 'useState' },
  { quiz: 'tech', question: 'Which database is a NoSQL type?', options: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL Server'], answer: 'MongoDB' },
  { quiz: 'tech', question: 'PM2 is mainly used for?', options: ['Testing', 'Deploying', 'Monitoring', 'Debugging'], answer: 'Monitoring' },
  { quiz: 'tech', question: 'Docker images are ...?', options: ['Containers', 'Binary files', 'Templates', 'Services'], answer: 'Templates' },
  { quiz: 'tech', question: 'Which library helps with state management in React?', options: ['Redux', 'Express', 'Tailwind', 'Bootstrap'], answer: 'Redux' },
  { quiz: 'tech', question: 'Which is a frontend framework?', options: ['Laravel', 'React', 'Node.js', 'MongoDB'], answer: 'React' },
  { quiz: 'tech', question: 'Which tool is used for API testing?', options: ['Postman', 'Photoshop', 'Jira', 'Slack'], answer: 'Postman' },
];

const quizzesMeta = {
  general: { title: 'General Knowledge Quiz' },
  tech: { title: 'Tech Quiz' },
};

function shuffle(arr) {
  let copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function Timer({ duration, onTimeUp, isActive }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;
    setTimeLeft(duration);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isActive, duration, onTimeUp]);

  return (
    <div style={{
      fontWeight: 'bold',
      color: '#ffc107',
      fontSize: '1.2em',
      marginBottom: 10,
      textShadow: '0 0 8px #333, 0 0 8px #ffc10770'
    }}>
      ⏰ Time Left: {timeLeft}s
    </div>
  );
}

  // Animation keyframes for Next Question
  const slideInStyles = `
  @keyframes slideInUp {
    0% { opacity: 0; transform: translateY(35px);}
    100% { opacity:1; transform: translateY(0);}
  }
  `;

function App() {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);
  const displayedQuestions = 7;
  const questionTime = 15;



  useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = slideInStyles;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  useEffect(() => {
    if (selectedQuiz) {
      const filtered = allQuestions.filter(q => q.quiz === selectedQuiz);
      setQuestions(shuffle(filtered).slice(0, displayedQuestions));
      setCurrentQuestion(0);
      setScore(0);
      setSelectedOption("");
      setIsAnswered(false);
      setShowResults(false);
    }
  }, [selectedQuiz]);

  const question = questions[currentQuestion];

  if (selectedQuiz && !question) {
    return (
      <div style={styles.mainDark}>
        <div style={styles.container}>
          <h1>{quizzesMeta[selectedQuiz].title}</h1>
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  if (!selectedQuiz) {
    return (
      <div style={styles.mainDark}>
        <div style={styles.container}>
          <h1 style={styles.title}>Choose a Quiz</h1>
          {Object.keys(quizzesMeta).map((key) => (
            <button
              key={key}
              style={styles.animatedButton}
              onClick={() => setSelectedQuiz(key)}
            >
              {quizzesMeta[key].title}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const totalQuestions = questions.length;

  const handleAnswer = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === question.answer) setScore(score + 1);
  };

  const nextQuestion = () => {
    setSelectedOption("");
    setIsAnswered(false);
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleTimeUp = () => {
    if (!isAnswered) {
      setIsAnswered(true);
      setTimeout(nextQuestion, 1000);
    }
  };

  if (showResults) {
    return (
      <div style={styles.mainDark}>
        <div style={styles.container}>
          <h1 style={{ color:'#ffd700', textShadow:'0 0 8px #ffd70088' }}>{quizzesMeta[selectedQuiz].title} - Results</h1>
          <p style={styles.resultScore}>Your Score: {score} / {displayedQuestions}</p>
          <button
            style={styles.animatedButton}
            onClick={() => setSelectedQuiz(null)}
          >
            Take Another Quiz (Questions shuffled!)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.mainDark}>
      <div style={styles.container}>
        <h1 style={{ color:'#ffd700', textShadow:'0 0 16px #ffd70066' }}>{quizzesMeta[selectedQuiz].title}</h1>
        <Timer duration={questionTime} onTimeUp={handleTimeUp} isActive={!isAnswered} />
        <div style={styles.progressBarContainer}>
          <div
            style={{
              ...styles.progressBar,
              width: `${((currentQuestion + 1) / totalQuestions) * 100}%`,
              background: 'linear-gradient(90deg,#ffd700 30%,#37003c 100%)',
              boxShadow: '0 0 16px #ffd70055,0 0 2px #37003c'
            }}
          />
        </div>
        <h2 style={styles.qHeader}>Question {currentQuestion + 1} of {displayedQuestions}:</h2>
        <p style={styles.question}>{question.question}</p>
        <div>
          {question.options.map((option) => {
            let background = styles.animatedButton.background;
            let boxShadow = styles.animatedButton.boxShadow;
            let color = '#eee';
            if (isAnswered) {
              if (option === question.answer) {
                background = 'linear-gradient(90deg,#37003c 0%,#ffd700 90%)';
                boxShadow = '0 0 18px #ffd700, 0 0 6px #fff7b7';
                color = '#ffe066';
              }
              else if (option === selectedOption) {
                background = 'linear-gradient(90deg,#870000 0%,#37003c 100%)';
                boxShadow = '0 0 6px #ff1744, 0 0 2px #ffd70033';
                color = '#ffcfcf';
              }
            } else if (selectedOption === option) {
              background = 'linear-gradient(90deg,#222,#333 60%,#ffd700 100%)';
              boxShadow = '0 0 8px #ffd70080,0 0 4px #ffd70020';
              color = '#ffe066';
            }
            return (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                style={{
                  ...styles.animatedButton,
                  background,
                  boxShadow,
                  color,
                  margin: '10px 0',
                  border: isAnswered ? (option === question.answer ? "2px solid #ffd700" : "2px solid #880808") : "2px solid #444",
                  pointerEvents: isAnswered ? "none" : "auto",
                }}
              >
                {option}
              </button>
            );
          })}
        </div>
        {isAnswered && (
          <button onClick={nextQuestion}
            style={{
              ...styles.animatedButton,
              background: 'linear-gradient(90deg,#140024 40%, #37003c 100%)',
              color:'#ffc',
              marginTop: 22,
              border: '2px solid #37003c',
              fontWeight: 700,
              fontSize: '1.09em',
              letterSpacing: 1,
              opacity: 1,
              boxShadow: '0 0 18px #14002486, 0 0 7px #ffd70044',
              animation: 'slideInUp 0.48s',
              animationFillMode: 'both'
            }}>
            {currentQuestion + 1 === totalQuestions ? 'See Results' : 'Next Question'}
          </button>
        )}
      </div>
    </div>
  );
}

// Styling with dark theme, glowing gold, and button animation
const styles = {
  mainDark: {
    minHeight: '100vh',
    width: '100vw',
    background: 'linear-gradient(135deg, #181824 0%, #37003c 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  container: {
    background: 'rgba(28,23,33,0.98)',
    borderRadius: '22px',
    boxShadow: '0 4px 32px 0 rgba(60,186,146,0.12), 0 0 38px #ffd70022',
    padding: 28,
    maxWidth: 720,
    minWidth: 340,
    margin: 'auto',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    textAlign: 'center',
    color: '#eeeeee'
  },
  title: {
    fontSize: '2em',
    color: '#ffd700',
    fontWeight: 700,
    textShadow: '0 0 16px #ffd70088'
  },
  qHeader: {
    color: '#ffe066',
    fontSize: '1.12em',
    fontWeight: 600,
    marginBottom: 6,
    textShadow:'0 0 6px #ffd70055'
  },
  question: {
    fontSize: '1.3em',
    fontWeight: 500,
    marginBottom: 6,
    color: '#eee',
    textShadow: '0 0 1px #ffd70044'
  },
  animatedButton: {
    display: 'block',
    width: '100%',
    padding: '12px',
    margin: '12px 0',
    fontSize: '1.08em',
    borderRadius: '32px',
    border: '2px solid #444',
    background: 'linear-gradient(90deg,#2b2a38 30%,#3e265c 100%)',
    color: '#eee',
    fontWeight: 500,
    letterSpacing: 1,
    boxShadow: '0px 2px 12px #222',
    cursor: 'pointer',
    transition: 'box-shadow 0.3s cubic-bezier(.4,0,.2,1),background 1s,color .5s',
    outline: 'none',
    position: 'relative',
  },
  progressBarContainer: {
    height: 14,
    width: '100%',
    backgroundColor: '#20222a',
    borderRadius: 12,
    marginBottom: 18,
    overflow: 'hidden',
    boxShadow: '0 1px 8px #ffd70055'
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg,#ffd700 30%,#37003c 100%)',
    transition: 'width 0.5s cubic-bezier(.4,0,.2,1)'
  },
  resultScore: {
    fontSize: '1.6em',
    color: '#ffd700',
    margin: '20px 0',
    textShadow:'0 0 8px #ffd70088'
  }
};

export default App;
