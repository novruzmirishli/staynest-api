import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api'

function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am the StayNest AI Assistant. Ask me about accommodation, bookings, or travelling around Azerbaijan!',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const sendMessage = async (event) => {
    event.preventDefault()

    const message = input.trim()
    if (!message || loading) return

    setMessages((current) => [...current, { role: 'user', text: message }])
    setInput('')
    setError('')
    setLoading(true)

    try {
      const result = await apiRequest('/api/v1/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ message }),
      })

      setMessages((current) => [
        ...current,
        { role: 'assistant', text: result.data.answer },
      ])
    } catch (err) {
      setError(err.message || 'Unable to contact the AI assistant.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="ai-page">
      <header className="details-header">
        <Link to="/" className="favorites-brand">
          <span className="brand-icon">S</span>
          StayNest
        </Link>
        <Link to="/" className="back-button">← Back to home</Link>
      </header>

      <main className="ai-container">
        <div className="ai-heading">
          <span className="eyebrow">YOUR TRAVEL COMPANION</span>
          <h1>StayNest AI Assistant</h1>
          <p>
            Get helpful accommodation and travel suggestions for Azerbaijan.
          </p>
        </div>

        <section className="ai-chat">
          <div className="ai-chat-header">
            <div className="ai-avatar">S</div>
            <div>
              <strong>StayNest Assistant</strong>
              <span>AI-powered travel support</span>
            </div>
            <span className="ai-status">Online</span>
          </div>

          <div className="ai-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`ai-message ${message.role === 'user' ? 'ai-user' : 'ai-bot'}`}
              >
                {message.text}
              </div>
            ))}

            {loading && (
              <div className="ai-message ai-bot">Thinking...</div>
            )}
          </div>

          {error && <p className="ai-error">{error}</p>}

          <form className="ai-input-form" onSubmit={sendMessage}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about travelling or accommodation..."
              maxLength={2000}
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()}>
              {loading ? 'Sending...' : 'Send ↑'}
            </button>
          </form>

          <p className="ai-disclaimer">
            AI suggestions are informational. Check the platform for actual
            property availability and prices.
          </p>
        </section>
      </main>
    </div>
  )
}

export default AIAssistant
