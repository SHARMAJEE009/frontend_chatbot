import React from 'react'
import Chatbot from './components/Chatbot'
import TicketForm from './components/TicketForm'

function CircularDotsSymbol({ size = 24, color = '#61dafb' }) {
  // Simple circular dots symbol with 3 dots horizontally aligned
  const dotSize = size / 5
  const gap = dotSize
  return (
    <svg
      width={size}
      height={dotSize}
      viewBox={`0 0 ${size} ${dotSize}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ verticalAlign: 'middle', marginRight: 8 }}
    >
      <circle cx={dotSize / 2} cy={dotSize / 2} r={dotSize / 2} fill={color} />
      <circle cx={dotSize / 2 + dotSize + gap} cy={dotSize / 2} r={dotSize / 2} fill={color} />
      <circle cx={dotSize / 2 + 2 * (dotSize + gap)} cy={dotSize / 2} r={dotSize / 2} fill={color} />
    </svg>
  )
}

function Header() {
  return (
    <header
      style={{
        backgroundColor: '#282c34',
        color: 'white',
        padding: '1rem 2rem',
        textAlign: 'center',
        fontSize: '1.75rem',
        fontWeight: 'bold',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        userSelect: 'none',
      }}
    >
      <CircularDotsSymbol size={28} color="#61dafb" />
      Onelogica Support
    </header>
  )
}

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#282c34',
        color: 'white',
        padding: '1rem 2rem',
        textAlign: 'center',
        marginTop: '2rem',
        fontSize: '0.9rem',
        userSelect: 'none',
      }}
    >
      ; {new Date().getFullYear()} Onelogica. All rights reserved.
    </footer>
  )
}

export default function App() {
  return (
    <div
      style={{
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto',
        backgroundColor: 'rgba(0,0,0,0.5)',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: 8,
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          width: '90%',
          maxWidth: 900,
          maxHeight: '90vh',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Header />
        <main style={{ padding: '1rem 2rem', flexGrow: 1 }}>
          <p>Use the chatbot to discuss your issue, or submit a ticket directly.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <h2>Chatbot</h2>
              <Chatbot />
            </div>
            <div>
              <h2>Create Ticket</h2>
              <TicketForm />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
