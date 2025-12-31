import React from 'react'
import './Dice.css'

const Dice = ({ value, isRolling }) => {
  const renderDots = (num) => {
    const dotPositions = {
      1: ['center'],
      2: ['top-right', 'bottom-left'],
      3: ['top-right', 'center', 'bottom-left'],
      4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
      6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
    }

    return dotPositions[num]?.map((pos, index) => (
      <div key={index} className={`dot ${pos}`}></div>
    ))
  }

  return (
    <div className={`dice ${isRolling ? 'rolling' : ''}`}>
      <div className="dice-face">
        {renderDots(value)}
      </div>
    </div>
  )
}

export default Dice
