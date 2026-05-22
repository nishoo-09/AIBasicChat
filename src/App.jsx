import { useState } from 'react'

export default function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = input
    setMessages(prev => [...prev, { from: 'user', text: userMsg }])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      })
      const data = await res.json()
      setMessages(prev => [...prev, { from: 'bot', text: data.reply || data.error }])
    } catch {
      setMessages(prev => [...prev, { from: 'bot', text: 'Error: could not reach the server.' }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage()
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.avatar}>🤖</div>
          <div>
            <p style={styles.title}>AI Assistant</p>
            <p style={styles.subtitle}>Always here to help</p>
          </div>
        </div>
        <div style={styles.chatBox}>
          {messages.map((msg, i) => (
            <div key={i} style={msg.from === 'user' ? styles.userMsg : styles.botMsg}>
              {msg.text}
            </div>
          ))}
          {loading && <div style={styles.botMsg}>Typing...</div>}
        </div>
        <div style={styles.inputRow}>
          <input
            style={styles.input}
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button style={{ ...styles.button, opacity: loading ? 0.6 : 1 }} onClick={sendMessage} disabled={loading}>
            {loading ? '⏳' : '➤'}
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', background: '#eae6df', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif" },
  container: { display: 'flex', flexDirection: 'column', width: 420, height: 620, borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.18)' },
  header: { background: '#075e54', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12 },
  avatar: { width: 42, height: 42, borderRadius: '50%', background: '#25d366', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 },
  title: { margin: 0, color: '#fff', fontSize: 16, fontWeight: 600 },
  subtitle: { margin: '2px 0 0', color: '#b2dfdb', fontSize: 12 },
  chatBox: { flex: 1, display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto', padding: '16px 12px', background: '#eae6df', backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c5b8a8' fill-opacity='0.2'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" },
  userMsg: { alignSelf: 'flex-end', background: '#dcf8c6', color: '#111', padding: '8px 12px', borderRadius: '12px 12px 2px 12px', maxWidth: '72%', fontSize: 14, lineHeight: 1.5, boxShadow: '0 1px 2px rgba(0,0,0,0.15)', wordBreak: 'break-word' },
  botMsg: { alignSelf: 'flex-start', background: '#fff', color: '#111', padding: '8px 12px', borderRadius: '12px 12px 12px 2px', maxWidth: '72%', fontSize: 14, lineHeight: 1.5, boxShadow: '0 1px 2px rgba(0,0,0,0.1)', wordBreak: 'break-word' },
  inputRow: { display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: '#f0f0f0', borderTop: '1px solid #ddd' },
  input: { flex: 1, padding: '10px 16px', borderRadius: 24, border: 'none', background: '#fff', fontSize: 14, outline: 'none', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', color: '#111' },
  button: { width: 42, height: 42, borderRadius: '50%', border: 'none', background: '#25d366', color: '#fff', cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 6px rgba(37,211,102,0.4)' }
}
