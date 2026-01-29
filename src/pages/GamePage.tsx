import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAnagramGame } from '../hooks/useAnagramGame';
import { useSettingsStore } from '../store/useSettingsStore';
import { useLeaderboardStore } from '../store/useLeaderboardStore';
import { Button } from '../components/Button';
import { LetterTile } from '../components/LetterTile';
import { Modal } from '../components/Modal';
import styles from './GamePage.module.css';

export const GamePage = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { settings } = useSettingsStore();
  const { addResult } = useLeaderboardStore();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lastScore, setLastScore] = useState(0);

  const onGameFinish = (score: number) => {
    setLastScore(score);
    setIsModalOpen(true);
    
    if (score > 0 && username) { // Only save positive scores? Or all? Let's save all finished games.
       addResult({
         username: username || 'Anonymous',
         score: score,
         difficulty: settings.difficulty
       });
    }
  };

  const {
    availableLetters,
    selectedLetters,
    timeLeft,
    handleLetterSelect,
    handleLetterDeselect,
    handleReset,
    handleSubmit,
    nextRound
  } = useAnagramGame(onGameFinish, settings.timeLimit);

  const handleNextRound = () => {
    setIsModalOpen(false);
    nextRound();
  };

  const handleExit = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={styles.gameContainer}>
      <div className={styles.header}>
        <h2>Player: {username}</h2>
      </div>
      <div className={styles.statsBar}>
        <span>Time: {formatTime(timeLeft)}</span>
      </div>

      <div className={styles.wordDisplay}>
        {selectedLetters.length === 0 ? (
           <span className={styles.placeholderText}>Click letters to build a word</span>
        ) : (
          selectedLetters.map((letter) => (
            <LetterTile 
              key={letter.id} 
              letter={letter.char} 
              onClick={() => handleLetterDeselect(letter)}
            />
          ))
        )}
      </div>

      <div className={styles.scrambledArea}>
        {availableLetters.map((letter) => (
          <LetterTile 
            key={letter.id} 
            letter={letter.char} 
            onClick={() => handleLetterSelect(letter)} 
          />
        ))}
      </div>

      <div className={styles.controls}>
        <Button variant="secondary" onClick={handleReset}>Reset Letters</Button>
        <Button onClick={handleSubmit}>Submit Word</Button>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        title="Round Finished!"
        onClose={handleExit} // Closing modal manually counts as exit? Or should force choice.
      >
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p>Your score: <strong>{lastScore}</strong></p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
             <Button onClick={handleNextRound}>Next Round</Button>
             <Button variant="secondary" onClick={handleExit}>Back to Menu</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
