import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../components/Modal'
import './mobile.css'

const GAMES = [
  { id: 1, title: 'Galaxy Runner', genre: 'Arcade', rating: 4.6, color: '#6EE7B7' },
  { id: 2, title: 'Castle Quest', genre: 'RPG', rating: 4.8, color: '#93C5FD' },
  { id: 3, title: 'Racing Rush', genre: 'Racing', rating: 4.4, color: '#FDE68A' },
]

export default function MobileGamesPage() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  const openModal = (game) => { setActive(game); setOpen(true) }
  const closeModal = () => { setOpen(false); setActive(null) }

  return (
    <div className="mobile-wrap">
      <header className="header">
        <motion.h1 className="title" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>Mobile Games</motion.h1>
        <p className="subtitle">Curated top games for your phone</p>
      </header>

      <section className="games">
        {GAMES.map((g, idx) => (
          <motion.button key={g.id} className="game-card" style={{ background: g.color }}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * idx }}
            onClick={() => openModal(g)}
          >
            <div className="game-title">{g.title}</div>
            <div className="game-meta">
              <span>{g.genre}</span>
              <span>★ {g.rating}</span>
            </div>
          </motion.button>
        ))}
      </section>

      <footer className="footer">
        <button className="cta" onClick={() => setOpen(true)}>Open modal</button>
      </footer>

      <Modal isOpen={open} onClose={closeModal} title={active ? active.title : 'Game details'}>
        {active ? (
          <div className="modal-body">
            <p><b>Genre:</b> {active.genre}</p>
            <p><b>Rating:</b> {active.rating}</p>
            <p>Short game description and install link.</p>
            <button className="primary">Play</button>
          </div>
        ) : (
          <p>Modal content.</p>
        )}
      </Modal>
    </div>
  )
}
