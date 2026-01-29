import { useNavigate } from 'react-router-dom';
import { useLeaderboardStore } from '../store/useLeaderboardStore';
import { Button } from '../components/Button';
import styles from './LeaderboardPage.module.css';

export const LeaderboardPage = () => {
  const navigate = useNavigate();
  const { results, clearLeaderboard } = useLeaderboardStore();

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <h2>Leaderboard</h2>
      
      {results.length === 0 ? (
        <p className={styles.empty}>No games played yet.</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Player</th>
                <th>Difficulty</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.id}>
                  <td>{new Date(result.date).toLocaleDateString()} {new Date(result.date).toLocaleTimeString()}</td>
                  <td>{result.username}</td>
                  <td className={styles.capitalize}>{result.difficulty}</td>
                  <td className={styles.score}>{result.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={styles.actions}>
        <Button onClick={handleBack}>Back to Menu</Button>
        {results.length > 0 && (
          <Button variant="danger" onClick={clearLeaderboard}>Clear History</Button>
        )}
      </div>
    </div>
  );
};
