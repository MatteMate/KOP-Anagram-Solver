import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { SettingsForm } from '../components/SettingsForm';
import styles from './StartPage.module.css';

export const StartPage = () => {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleStart = () => {
    if (username.trim()) {
      navigate(`/game/${username}`);
    } else {
      alert('Please enter your name');
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Ready to Play?</h2>
      <p className={styles.description}>
        Unscramble the letters to find the hidden word!
      </p>
      
      <div className={styles.inputSection}>
        <input
          type="text"
          placeholder="Enter your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={styles.nameInput}
        />
      </div>

      <div className={styles.rules}>
        <h3>Rules:</h3>
        <ul>
          <li>You will be given a set of scrambled letters.</li>
          <li>Click the letters in the correct order.</li>
          <li>Find the word before time runs out!</li>
        </ul>
      </div>

      <div className={styles.settingsSection}>
        <h3>Game Settings</h3>
        <SettingsForm />
      </div>

      <div className={styles.buttonGroup}>
        <Button onClick={handleStart} className={styles.startButton}>Start Game</Button>
        <Button onClick={() => navigate('/leaderboard')} variant="secondary" className={styles.secondaryButton}>Leaderboard</Button>
      </div>
    </div>
  );
};
