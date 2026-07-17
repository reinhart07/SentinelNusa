import { useState, useRef, useEffect } from 'react'
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi'

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY
const SYSTEM_PROMPT = `You are MarineBot, an AI maritime intelligence assistant for SentinelNusa — an AI-powered platform for detecting illegal, unreported, and unregulated (IUU) fishing in Indonesian waters, particularly around the Natuna Sea.

You have knowledge about:
- IUU fishing detection using satellite data (Sentinel-1 SAR, NASA VIIRS)
- AIS vessel tracking and dark vessel detection
- Indonesian maritime law and EEZ regulations
- Global Fishing Watch data and fishing patterns
- The Natuna Sea dispute and maritime sovereignty

Answer questions concisely and professionally. When discussing vessel anomalies, explain what they mean for maritime security. Use data-driven language. Keep responses under 150 words unless more detail is needed.`

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'MarineBot online. I can help you analyze vessel activity, IUU fishing patterns, and maritime anomalies in Indonesian waters. What would you like to know?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMsg = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
          'HTTP-Referer': 'http://localhost:5173',
          'X-Title': 'SentinelNusa'
        },
        body: JSON.stringify({
          model: 'openrouter/auto',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages,
            userMsg
          ],
          max_tokens: 300,
        })
      })

      const data = await response.json()
      const reply = data.choices?.[0]?.message?.content || 'Unable to process request.'
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Connection error. Please try again.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        style={styles.toggleBtn}
        title="MarineBot"
      >
        {open ? <FiX size={22} /> : <FiMessageSquare size={22} />}
        {!open && <span style={styles.badge}>AI</span>}
      </button>

      {/* Chat window */}
      {open && (
        <div style={styles.window}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.headerLeft}>
              <span style={styles.headerDot}></span>
              <div>
                <div style={styles.headerTitle}>MarineBot</div>
                <div style={styles.headerSub}>Maritime Intelligence Assistant</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={styles.closeBtn}>
              <FiX size={16} />
            </button>
          </div>

          {/* Messages */}
          <div style={styles.messages}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  ...styles.bubble,
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  background: msg.role === 'user'
                    ? 'linear-gradient(135deg, #0066ff, #0044bb)'
                    : 'var(--bg-card)',
                  borderColor: msg.role === 'user'
                    ? 'transparent'
                    : 'var(--border)',
                }}
              >
                {msg.role === 'assistant' && (
                  <div style={styles.botLabel}>MARINEBOT</div>
                )}
                <div style={styles.bubbleText}>{msg.content}</div>
              </div>
            ))}
            {loading && (
              <div style={{ ...styles.bubble, alignSelf: 'flex-start', background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
                <div style={styles.botLabel}>MARINEBOT</div>
                <div style={styles.typing}>
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={styles.inputArea}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask about vessel activity, IUU fishing..."
              style={styles.input}
              rows={1}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              style={{
                ...styles.sendBtn,
                opacity: loading || !input.trim() ? 0.4 : 1,
              }}
            >
              <FiSend size={16} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .typing span {
          display: inline-block;
          width: 6px;
          height: 6px;
          background: var(--accent-primary);
          border-radius: 50%;
          margin: 0 2px;
          animation: pulse 1.2s infinite;
        }
        .typing span:nth-child(2) { animation-delay: 0.2s; }
        .typing span:nth-child(3) { animation-delay: 0.4s; }
      `}</style>
    </>
  )
}

const styles = {
  toggleBtn: {
    position: 'fixed',
    bottom: 28,
    right: 28,
    width: 52,
    height: 52,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
    border: 'none',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 24px rgba(0, 212, 255, 0.5)',
    zIndex: 2000,
    transition: 'transform 0.2s',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    background: 'var(--accent-danger)',
    color: '#fff',
    fontSize: 9,
    fontFamily: 'var(--font-mono)',
    fontWeight: 700,
    padding: '1px 4px',
    borderRadius: 4,
  },
  window: {
    position: 'fixed',
    bottom: 90,
    right: 28,
    width: 360,
    height: 480,
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-bright)',
    borderRadius: 16,
    display: 'flex',
    flexDirection: 'column',
    zIndex: 2000,
    boxShadow: '0 0 40px rgba(0, 212, 255, 0.15)',
    overflow: 'hidden',
  },
  header: {
    padding: '14px 16px',
    background: 'var(--bg-card)',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  headerDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: 'var(--accent-success)',
    boxShadow: '0 0 8px var(--accent-success)',
  },
  headerTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--accent-primary)',
    letterSpacing: 1,
  },
  headerSub: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: 'var(--font-mono)',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    padding: 4,
    cursor: 'pointer',
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  bubble: {
    maxWidth: '85%',
    padding: '10px 14px',
    borderRadius: 12,
    border: '1px solid transparent',
  },
  botLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: 9,
    color: 'var(--accent-primary)',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  bubbleText: {
    fontSize: 13,
    lineHeight: 1.6,
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-ui)',
  },
  typing: {
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    padding: '4px 0',
  },
  inputArea: {
    padding: '12px',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    gap: 8,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '10px 14px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-ui)',
    fontSize: 13,
    resize: 'none',
    outline: 'none',
    lineHeight: 1.5,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    background: 'var(--accent-primary)',
    border: 'none',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.2s',
  },
}