
import { useState, useEffect } from 'react'
import './AdminDashboard.css'

const categories = [
  'Maths',
  'English',
  'Science',
  'General Knowledge'
]

function AdminDashboard({ onLogout }) {
  const [category, setCategory] = useState('Maths')
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState(['', '', '', ''])
  const [answer, setAnswer] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [refresh, setRefresh] = useState(0)
  const [selectedUser, setSelectedUser] = useState('All')
  const [activeSection, setActiveSection] = useState('dashboard')

  // Toast message
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return

    const timer = setTimeout(() => {
      setToast(null)
    }, 3000)

    return () => clearTimeout(timer)
  }, [toast])

  const allQuestions = JSON.parse(
    localStorage.getItem('adminQuestions') || '{}'
  )

  const questions = allQuestions[category] || []

  const allResults = JSON.parse(
    localStorage.getItem('quizResults') || '[]'
  ).slice().reverse()

  const userEmails = [
    ...new Set(
      allResults.map(result => result.userEmail).filter(Boolean)
    )
  ]

  const filteredResults = selectedUser === 'All'
    ? allResults
    : allResults.filter(
        result =>
          result.userEmail?.toLowerCase() === selectedUser.toLowerCase()
      )

  const totalQuestions = categories.reduce(
    (total, subject) =>
      total + (allQuestions[subject]?.length || 0),
    0
  )

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...options]
    updatedOptions[index] = value
    setOptions(updatedOptions)
  }

  const clearForm = () => {
    setQuestion('')
    setOptions(['', '', '', ''])
    setAnswer('')
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (new Set(options.map(option =>
      option.trim().toLowerCase()
    )).size !== 4) {
      setToast({
        type: 'error',
        message: 'Please enter four different options.'
      })
      return
    }

    if (!options.includes(answer)) {
      setToast({
        type: 'error',
        message: 'Please select a correct answer from the options.'
      })
      return
    }

    const updatedData = JSON.parse(
      localStorage.getItem('adminQuestions') || '{}'
    )

    if (!updatedData[category]) {
      updatedData[category] = []
    }

    const newQuestion = {
      id: editingId || Date.now(),
      question: question.trim(),
      options,
      answer
    }

    if (editingId) {
      updatedData[category] = updatedData[category].map(q =>
        q.id === editingId ? newQuestion : q
      )
    } else {
      updatedData[category].push(newQuestion)
    }

    localStorage.setItem(
      'adminQuestions',
      JSON.stringify(updatedData)
    )

    setToast({
      type: 'success',
      message: editingId
        ? 'Question updated successfully!'
        : 'Question added successfully!'
    })

    clearForm()
    setRefresh(previous => previous + 1)
    setActiveSection('manage')
  }

  const handleEdit = (q) => {
    setQuestion(q.question)
    setOptions([...q.options])
    setAnswer(q.answer)
    setEditingId(q.id)
    setActiveSection('add')
    window.scrollTo(0, 0)
  }

  const handleDelete = (id) => {
    if (!window.confirm(
      'Are you sure you want to delete this question?'
    )) {
      return
    }

    const updatedData = JSON.parse(
      localStorage.getItem('adminQuestions') || '{}'
    )

    updatedData[category] = (updatedData[category] || []).filter(
      q => q.id !== id
    )

    localStorage.setItem(
      'adminQuestions',
      JSON.stringify(updatedData)
    )

    setRefresh(previous => previous + 1)

    setToast({
      type: 'success',
      message: 'Question deleted successfully!'
    })
  }

  void refresh

  return (
    <div className="admin-layout">

      {/* TOAST MESSAGE */}

      {toast && (
        <div className={`toast-message ${toast.type}`}>
          <span>
            {toast.type === 'success' ? '✓' : '!'}
          </span>

          {toast.message}

          <button onClick={() => setToast(null)}>
            ×
          </button>
        </div>
      )}

      {/* SIDEBAR */}

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <span className="admin-brand-icon">🎓</span>
          <div>
            <h2>Kids Quiz</h2>
            <p>Admin Panel</p>
          </div>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <button
          className={activeSection === 'dashboard' ? 'sidebar-link active' : 'sidebar-link'}
          onClick={() => setActiveSection('dashboard')}
        >
          <span>📊</span> Dashboard
        </button>

        <button
          className={activeSection === 'add' ? 'sidebar-link active' : 'sidebar-link'}
          onClick={() => {
            clearForm()
            setActiveSection('add')
          }}
        >
          <span>➕</span> Add Question
        </button>

        <button
          className={activeSection === 'manage' ? 'sidebar-link active' : 'sidebar-link'}
          onClick={() => setActiveSection('manage')}
        >
          <span>📚</span> Manage Questions
        </button>

        <button
          className={activeSection === 'results' ? 'sidebar-link active' : 'sidebar-link'}
          onClick={() => setActiveSection('results')}
        >
          <span>🏆</span> User Results
        </button>

        <div className="sidebar-bottom">
          <button className="logout-btn" onClick={onLogout}>
            🚪 Logout
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <h1>
              {activeSection === 'dashboard' && 'Dashboard'}
              {activeSection === 'add' && (
                editingId ? 'Edit Question' : 'Add New Question'
              )}
              {activeSection === 'manage' && 'Manage Questions'}
              {activeSection === 'results' && 'User Quiz Results'}
            </h1>

            <p>Welcome back, Admin! Manage your Kids Quiz platform.</p>
          </div>

          <div className="admin-profile">
            <span>👨‍💻</span>
            <div>
              <strong>Administrator</strong>
              <small>Admin</small>
            </div>
          </div>
        </header>

        {/* DASHBOARD */}

        {activeSection === 'dashboard' && (
          <>
            <section className="admin-welcome">
              <div>
                <h2>Hello, Admin! 👋</h2>
                <p>Here is what's happening with your quiz platform.</p>
              </div>
              <span>📖</span>
            </section>

            <section className="admin-stats">

              <div className="stat-card purple">
                <span>📚</span>
                <p>Total Questions</p>
                <h2>{totalQuestions}</h2>
              </div>

              <div className="stat-card blue">
                <span>👥</span>
                <p>Registered Users</p>
                <h2>{userEmails.length}</h2>
              </div>

              <div className="stat-card green">
                <span>🏆</span>
                <p>Quiz Attempts</p>
                <h2>{allResults.length}</h2>
              </div>

              <div className="stat-card orange">
                <span>📂</span>
                <p>Categories</p>
                <h2>{categories.length}</h2>
              </div>

            </section>
          </>
        )}

        {/* ADD QUESTION */}

        {activeSection === 'add' && (
          <section className="admin-panel form-panel">

            <div className="section-heading">
              <div className="section-icon">➕</div>
              <div>
                <h2>
                  {editingId ? 'Update Question' : 'Create a New Question'}
                </h2>
                <p>Add questions and answer options for your quiz.</p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="admin-question-form"
            >

              <div className="form-group">
                <label>Select Subject</label>

                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value)
                    clearForm()
                  }}
                >
                  {categories.map(subject => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Question</label>

                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Enter your question here..."
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label>Answer Options</label>

                <div className="admin-option-grid">

                  {options.map((option, index) => (
                    <div className="option-input-group" key={index}>

                      <span className="option-label">
                        {String.fromCharCode(65 + index)}.
                      </span>

                      <input
                        value={option}
                        onChange={(e) =>
                          handleOptionChange(index, e.target.value)
                        }
                        placeholder={`Enter option ${String.fromCharCode(65 + index)}`}
                        required
                      />

                    </div>
                  ))}

                </div>
              </div>

              <div className="form-group">
                <label>Correct Answer</label>

                <select
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  required
                >
                  <option value="">Choose the correct answer</option>

                  {options
                    .filter(option => option.trim() !== '')
                    .map((option, index) => (
                      <option key={index} value={option}>
                        {String.fromCharCode(65 + index)}. {option}
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-actions">

                <button
                  type="submit"
                  className="primary-admin-btn"
                >
                  {editingId ? '✏️ Update Question' : '💾 Save Question'}
                </button>

                <button
                  type="button"
                  className="secondary-admin-btn"
                  onClick={clearForm}
                >
                  Clear Form
                </button>

              </div>

            </form>
          </section>
        )}

        {/* MANAGE QUESTIONS */}

        {activeSection === 'manage' && (
          <section className="admin-panel manage-panel">

            <div className="panel-title-row">
              <div>
                <h2>📚 Question Bank</h2>
                <p className="panel-description">
                  View, edit and delete your quiz questions.
                </p>
              </div>

              <button
                className="primary-admin-btn"
                onClick={() => {
                  clearForm()
                  setActiveSection('add')
                }}
              >
                + Add Question
              </button>
            </div>

            <div className="manage-filter-box">

              <div className="form-group">
                <label>Select Subject</label>

                <select
                  className="category-filter"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map(subject => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="question-total">
                <span>{questions.length}</span>
                Questions
              </div>

            </div>

            {questions.length === 0 ? (
              <div className="empty-state">
                <span>📭</span>
                <h3>No Questions Yet</h3>
                <p>Start by adding questions for {category}.</p>

                <button
                  className="primary-admin-btn"
                  onClick={() => {
                    clearForm()
                    setActiveSection('add')
                  }}
                >
                  Add First Question
                </button>
              </div>
            ) : (
              <div className="admin-question-list">

                {questions.map((q, index) => (
                  <div className="admin-question-card" key={q.id}>

                    <div className="question-card-heading">
                      <strong>Question {index + 1}</strong>
                      <span>{category}</span>
                    </div>

                    <h3>{q.question}</h3>

                    <div className="question-option-list">
                      {q.options.map((option, i) => (
                        <div className="manage-option" key={i}>

                          <span className="manage-option-label">
                            {String.fromCharCode(65 + i)}.
                          </span>

                          <span className="manage-option-text">
                            {option}
                          </span>

                          {option === q.answer && (
                            <b className="correct-label">
                              ✓ Correct Answer
                            </b>
                          )}

                        </div>
                      ))}
                    </div>

                    <div className="question-card-actions">

                      <button
                        className="edit-question-btn"
                        onClick={() => handleEdit(q)}
                      >
                        ✏️ Edit
                      </button>

                      <button
                        className="delete-question-btn"
                        onClick={() => handleDelete(q.id)}
                      >
                        🗑️ Delete
                      </button>

                    </div>

                  </div>
                ))}

              </div>
            )}

          </section>
        )}

        {/* USER RESULTS */}

        {activeSection === 'results' && (
          <section className="admin-panel">

            <h2>🏆 Student Performance</h2>
            <p className="panel-description">
              View quiz attempts and individual student scores.
            </p>

            <div className="results-filter">

              <div className="form-group">
                <label>Select User</label>

                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                >
                  <option value="All">All Users</option>

                  {userEmails.map(email => (
                    <option key={email} value={email}>
                      {email}
                    </option>
                  ))}
                </select>
              </div>

              <div className="attempt-count">
                Total Attempts: <strong>{filteredResults.length}</strong>
              </div>

            </div>

            {filteredResults.length === 0 ? (
              <div className="empty-state">
                <span>📊</span>
                <h3>No Quiz Results Yet</h3>
                <p>Student quiz results will appear here.</p>
              </div>
            ) : (
              <div className="admin-table-wrap">

                <table className="admin-results-table">
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>User Email</th>
                      <th>Subject</th>
                      <th>Score</th>
                      <th>Percentage</th>
                      <th>Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredResults.map((result, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{result.userEmail || 'Email not recorded'}</td>
                        <td>{result.category}</td>
                        <td>{result.score}/{result.total}</td>
                        <td>
                          <span className="percentage-badge">
                            {result.percentage}%
                          </span>
                        </td>
                        <td>{result.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>
            )}

          </section>
        )}

      </main>
    </div>
  )
}

export default AdminDashboard
