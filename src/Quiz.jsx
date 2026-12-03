
import { useState } from 'react'

// Get 5 random questions added by Admin
const getRandomQuestions = (category) => {
  const adminQuestions = JSON.parse(
    localStorage.getItem('adminQuestions') || '{}'
  )

  const allQuestions = adminQuestions[category] || []

  // Minimum 5 questions required
  if (allQuestions.length < 5) {
    return []
  }

  const shuffledQuestions = [...allQuestions]

  for (let i = shuffledQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[shuffledQuestions[i], shuffledQuestions[j]] =
      [shuffledQuestions[j], shuffledQuestions[i]]
  }

  return shuffledQuestions.slice(0, 5)
}

function Quiz({ category, onBack, userEmail }) {
  const [questions, setQuestions] = useState(
    () => getRandomQuestions(category)
  )

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)

  // No questions available
  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <button onClick={onBack}>
          ⬅ Back to Categories
        </button>

        <h1>{category} Quiz 🎯</h1>

        <h2>📚 Questions Not Available!</h2>

        <p>
          Admin has not added enough questions yet.
          Please try again later.
        </p>

      </div>
    )
  }

  const question = questions[currentQuestion]

  const progress =
    ((currentQuestion + 1) / questions.length) * 100

  const checkAnswer = (answer) => {
    if (selectedAnswer !== '') return

    setSelectedAnswer(answer)

    if (answer === question.answer) {
      setScore(previousScore => previousScore + 1)
    }
  }

  // Save quiz result
  const saveScore = () => {
    const percentage = (score / questions.length) * 100

    const newResult = {
      userEmail: userEmail,
      category: category,
      score: score,
      total: questions.length,
      percentage: percentage,
      date: new Date().toLocaleDateString()
    }

    const oldResults =
      JSON.parse(localStorage.getItem('quizResults') || '[]')

    oldResults.push(newResult)

    localStorage.setItem(
      'quizResults',
      JSON.stringify(oldResults)
    )
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer('')
    } else {
      saveScore()
      setShowResult(true)
    }
  }

  const playAgain = () => {
    const newQuestions = getRandomQuestions(category)

    if (newQuestions.length === 0) {
      return
    }

    setQuestions(newQuestions)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer('')
    setShowResult(false)
  }

  // RESULT SCREEN
  if (showResult) {
    const percentage = (score / questions.length) * 100

    return (
      <div className="quiz-container result-container">

        <h1>🎉 Quiz Completed!</h1>

        <div className="result-emoji">
          {percentage === 100
            ? '🏆'
            : percentage >= 60
            ? '🌟'
            : '💪'}
        </div>

        <h2>Your Score</h2>

        <h1>{score} / {questions.length}</h1>

        <h2>{percentage}%</h2>

        <p>
          {percentage === 100
            ? 'Amazing! Perfect Score! 🥳'
            : percentage >= 60
            ? 'Great job! Keep it up! 👏'
            : 'Good try! Practice makes you better! ❤️'}
        </p>

        <button onClick={playAgain}>
          🔄 Play Again
        </button>

        <button onClick={onBack}>
          ⬅ Back to Categories
        </button>

      </div>
    )
  }

  // QUIZ SCREEN
  return (
    <div className="quiz-container">

      <button onClick={onBack}>
        ⬅ Back to Categories
      </button>

      <h1>{category} Quiz 🎯</h1>

      <p>
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <h2>{question.question}</h2>

      {question.image && (
        <div className="question-image">
          {question.image}
        </div>
      )}

      <div className="quiz-options">

        {question.options.map((option, index) => {
          let answerClass = ''

          if (selectedAnswer !== '') {
            if (option === question.answer) {
              answerClass = 'correct-answer'
            } else if (option === selectedAnswer) {
              answerClass = 'wrong-answer'
            }
          }

          return (
            <button
              key={index}
              className={answerClass}
              onClick={() => checkAnswer(option)}
              disabled={selectedAnswer !== ''}
            >
              {option}
            </button>
          )
        })}

      </div>

      {selectedAnswer && (
        <>
          <h2>
            {selectedAnswer === question.answer
              ? '🎉 Correct Answer!'
              : '❌ Wrong Answer!'}
          </h2>

          <button
            className="next-btn"
            onClick={nextQuestion}
          >
            {currentQuestion === questions.length - 1
              ? 'See Result'
              : 'Next Question'}
          </button>
        </>
      )}

    </div>
  )
}

export default Quiz
