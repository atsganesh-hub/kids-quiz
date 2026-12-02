
import { useState } from 'react'

const quizData = {
  Maths: [
    {
      question: 'What fruit is this?',
      image: '🍎',
      options: ['Apple', 'Banana', 'Mango', 'Orange'],
      answer: 'Apple'
    },
    {
      question: 'What is 10 - 4?',
      options: ['5', '6', '7', '8'],
      answer: '6'
    },
    {
      question: 'What is 3 × 4?',
      options: ['7', '10', '12', '14'],
      answer: '12'
    },
    {
      question: 'What is 20 ÷ 5?',
      options: ['2', '3', '4', '5'],
      answer: '4'
    },
    {
      question: 'What is 8 + 7?',
      options: ['13', '14', '15', '16'],
      answer: '15'
    },
    {
      question: 'What is 9 + 6?',
      options: ['14', '15', '16', '17'],
      answer: '15'
    },
    {
      question: 'What is 5 × 5?',
      options: ['10', '15', '20', '25'],
      answer: '25'
    },
    {
      question: 'How many sides does a triangle have?',
      options: ['2', '3', '4', '5'],
      answer: '3'
    },
    {
      question: 'What is 30 - 12?',
      options: ['16', '18', '20', '22'],
      answer: '18'
    },
    {
      question: 'What is 7 × 3?',
      options: ['18', '20', '21', '24'],
      answer: '21'
    }
  ],

  English: [
    {
      question: 'What animal is this?',
      image: '🐘',
      options: ['Lion', 'Elephant', 'Tiger', 'Dog'],
      answer: 'Elephant'
    },
    {
      question: 'What is the opposite of Hot?',
      options: ['Warm', 'Cold', 'Heat', 'Fire'],
      answer: 'Cold'
    },
    {
      question: 'Choose the correct spelling.',
      options: ['Apel', 'Apple', 'Appel', 'Aple'],
      answer: 'Apple'
    },
    {
      question: 'What is the plural of Child?',
      options: ['Childs', 'Childes', 'Children', 'Childrens'],
      answer: 'Children'
    },
    {
      question: 'What is the opposite of Big?',
      options: ['Large', 'Small', 'Tall', 'Huge'],
      answer: 'Small'
    },
    {
      question: 'Which word is a colour?',
      options: ['Run', 'Blue', 'Jump', 'Eat'],
      answer: 'Blue'
    },
    {
      question: 'What is the opposite of Happy?',
      options: ['Sad', 'Glad', 'Joy', 'Smile'],
      answer: 'Sad'
    },
    {
      question: 'Which is a naming word?',
      options: ['Run', 'Beautiful', 'School', 'Quickly'],
      answer: 'School'
    },
    {
      question: 'What is the plural of Book?',
      options: ['Bookes', 'Books', 'Bookies', 'Book'],
      answer: 'Books'
    },
    {
      question: 'Which animal says Meow?',
      options: ['Dog', 'Cow', 'Cat', 'Horse'],
      answer: 'Cat'
    }
  ],

  Science: [
    {
      question: 'Which object is this?',
      image: '🌞',
      options: ['Moon', 'Sun', 'Earth', 'Star'],
      answer: 'Sun'
    },
    {
      question: 'Which planet do we live on?',
      options: ['Mars', 'Earth', 'Jupiter', 'Venus'],
      answer: 'Earth'
    },
    {
      question: 'Which part of a plant makes food?',
      options: ['Root', 'Stem', 'Leaf', 'Flower'],
      answer: 'Leaf'
    },
    {
      question: 'How many legs does a spider have?',
      options: ['6', '8', '4', '10'],
      answer: '8'
    },
    {
      question: 'What do humans breathe in?',
      options: ['Oxygen', 'Smoke', 'Carbon', 'Dust'],
      answer: 'Oxygen'
    },
    {
      question: 'Which is the closest star to Earth?',
      options: ['Moon', 'Sun', 'Mars', 'Venus'],
      answer: 'Sun'
    },
    {
      question: 'Which animal lives in water?',
      options: ['Elephant', 'Fish', 'Lion', 'Camel'],
      answer: 'Fish'
    },
    {
      question: 'How many senses do humans have?',
      options: ['3', '4', '5', '6'],
      answer: '5'
    },
    {
      question: 'What do plants need to grow?',
      options: ['Sunlight', 'Plastic', 'Smoke', 'Stone'],
      answer: 'Sunlight'
    },
    {
      question: 'Which gas do plants absorb?',
      options: ['Oxygen', 'Carbon dioxide', 'Helium', 'Hydrogen'],
      answer: 'Carbon dioxide'
    }
  ],

  'General Knowledge': [
    {
      question: 'Which animal is this?',
      image: '🐅',
      options: ['Lion', 'Tiger', 'Elephant', 'Deer'],
      answer: 'Tiger'
    },
    {
      question: 'What is the capital of India?',
      options: ['Mumbai', 'Chennai', 'New Delhi', 'Kolkata'],
      answer: 'New Delhi'
    },
    {
      question: 'How many days are there in a week?',
      options: ['5', '6', '7', '8'],
      answer: '7'
    },
    {
      question: 'Which festival is known as the festival of lights?',
      options: ['Holi', 'Eid', 'Diwali', 'Christmas'],
      answer: 'Diwali'
    },
    {
      question: 'How many colours are there in a rainbow?',
      options: ['5', '6', '7', '8'],
      answer: '7'
    },
    {
      question: 'Which is the national bird of India?',
      options: ['Parrot', 'Peacock', 'Crow', 'Sparrow'],
      answer: 'Peacock'
    },
    {
      question: 'Which is the largest ocean?',
      options: ['Indian', 'Atlantic', 'Pacific', 'Arctic'],
      answer: 'Pacific'
    },
    {
      question: 'How many months are there in a year?',
      options: ['10', '11', '12', '13'],
      answer: '12'
    },
    {
      question: 'Which is the national animal of India?',
      options: ['Lion', 'Tiger', 'Elephant', 'Deer'],
      answer: 'Tiger'
    },
    {
      question: 'Which planet is known as the Red Planet?',
      options: ['Earth', 'Mars', 'Venus', 'Saturn'],
      answer: 'Mars'
    }
  ]
}

// Randomly select 5 questions
const getRandomQuestions = (category) => {
  const allQuestions = quizData[category] || quizData.Maths

  const shuffledQuestions = [...allQuestions].sort(
    () => Math.random() - 0.5
  )

  return shuffledQuestions.slice(0, 5)
}

function Quiz({ category, onBack }) {

  const [questions, setQuestions] = useState(
    () => getRandomQuestions(category)
  )

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)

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

  const saveScore = () => {
    const percentage = (score / questions.length) * 100

    const newResult = {
      category: category,
      score: score,
      total: questions.length,
      percentage: percentage,
      date: new Date().toLocaleDateString()
    }

    const oldResults =
      JSON.parse(localStorage.getItem('quizResults')) || []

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
    setQuestions(getRandomQuestions(category))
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

        {question.options.map((option) => {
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
              key={option}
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
