import React, { useState, useEffect, useRef } from 'react'
import Dice from './Dice'
import './App.css'

function App() {
  const [player1Name, setPlayer1Name] = useState('Oyuncu 1')
  const [isEditingName, setIsEditingName] = useState(false)
  const [tempName, setTempName] = useState('')
  const [player1Dice, setPlayer1Dice] = useState(1)
  const [player2Dice, setPlayer2Dice] = useState(1)
  const [isRolling, setIsRolling] = useState(false)
  const [result, setResult] = useState(null)
  const [scores, setScores] = useState({ player1: 0, player2: 0, draws: 0 })
  const [gameStatus, setGameStatus] = useState('ready')

  const rollIntervalRef = useRef(null)

  const rollDice = () => {
    if (isRolling) return

    setIsRolling(true)
    setResult(null)
    setGameStatus('rolling')

    // Zarlar dönerken rastgele yüzler göster
    rollIntervalRef.current = setInterval(() => {
      setPlayer1Dice(Math.floor(Math.random() * 6) + 1)
      setPlayer2Dice(Math.floor(Math.random() * 6) + 1)
    }, 100)

    // 3 saniye sonra sonucu belirle
    setTimeout(() => {
      clearInterval(rollIntervalRef.current)

      const finalPlayer1 = Math.floor(Math.random() * 6) + 1
      const finalPlayer2 = Math.floor(Math.random() * 6) + 1

      setPlayer1Dice(finalPlayer1)
      setPlayer2Dice(finalPlayer2)
      setIsRolling(false)

      // Sonucu belirle
      let gameResult
      if (finalPlayer1 > finalPlayer2) {
        gameResult = 'win'
        setScores(prev => ({ ...prev, player1: prev.player1 + 1 }))
      } else if (finalPlayer1 < finalPlayer2) {
        gameResult = 'lose'
        setScores(prev => ({ ...prev, player2: prev.player2 + 1 }))
      } else {
        gameResult = 'draw'
        setScores(prev => ({ ...prev, draws: prev.draws + 1 }))
      }

      setResult(gameResult)
      setGameStatus('finished')
    }, 3000)
  }

  const getResultMessage = () => {
    switch (result) {
      case 'win':
        return { text: 'KAZANDINIZ!', emoji: '🎉', class: 'win' }
      case 'lose':
        return { text: 'KAYBETTİNİZ!', emoji: '😔', class: 'lose' }
      case 'draw':
        return { text: 'BERABERE!', emoji: '🤝', class: 'draw' }
      default:
        return null
    }
  }

  const getButtonText = () => {
    switch (gameStatus) {
      case 'rolling':
        return 'Zarlar Atılıyor...'
      case 'finished':
        return 'Tekrar Oyna'
      default:
        return 'Zar At!'
    }
  }

  const startEditingName = () => {
    setTempName(player1Name)
    setIsEditingName(true)
  }

  const saveName = () => {
    if (tempName.trim()) {
      setPlayer1Name(tempName.trim())
    }
    setIsEditingName(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveName()
    } else if (e.key === 'Escape') {
      setIsEditingName(false)
    }
  }

  const resultInfo = getResultMessage()

  return (
    <div className="game-container">
      <h1 className="title">🎲 Zar Oyunu 🎲</h1>

      <div className="scoreboard">
        <div className="score-item">
          <span className="score-label">Kazanma</span>
          <span className="score-value win">{scores.player1}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Berabere</span>
          <span className="score-value draw">{scores.draws}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Kaybetme</span>
          <span className="score-value lose">{scores.player2}</span>
        </div>
      </div>

      <div className="players-container">
        <div className="player">
          <div className="player-name-container">
            {isEditingName ? (
              <div className="name-edit">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  onKeyDown={handleKeyPress}
                  onBlur={saveName}
                  autoFocus
                  maxLength={15}
                />
              </div>
            ) : (
              <h2 className="player-name" onClick={startEditingName}>
                {player1Name}
                <span className="edit-icon">✏️</span>
              </h2>
            )}
          </div>
          <Dice value={player1Dice} isRolling={isRolling} />
          <div className="dice-value">{isRolling ? '?' : player1Dice}</div>
        </div>

        <div className="vs">VS</div>

        <div className="player">
          <h2 className="player-name pc">Bilgisayar</h2>
          <Dice value={player2Dice} isRolling={isRolling} />
          <div className="dice-value">{isRolling ? '?' : player2Dice}</div>
        </div>
      </div>

      {resultInfo && (
        <div className={`result-message ${resultInfo.class}`}>
          <span className="result-emoji">{resultInfo.emoji}</span>
          <span className="result-text">{resultInfo.text}</span>
        </div>
      )}

      <button
        className={`roll-button ${gameStatus}`}
        onClick={rollDice}
        disabled={isRolling}
      >
        {getButtonText()}
      </button>

      <p className="hint">
        {isEditingName ? 'İsminizi yazıp Enter tuşuna basın' : 'İsminize tıklayarak değiştirebilirsiniz'}
      </p>
    </div>
  )
}

export default App
