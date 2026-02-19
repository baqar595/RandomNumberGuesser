import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [currentGuess, setCurrentGuess] = useState<string>('');
  const [message, setMessage] = useState<string>('Start guessing...');
  const [attempts, setAttempts] = useState<number>(0);
  const [history, setHistory] = useState<number[]>([]);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);


  const initGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setCurrentGuess('');
    setMessage('I am thinking of a number between 1 and 100...');
    setAttempts(0);
    setHistory([]);
    setIsGameOver(false);
  };
  useEffect(() => {
    initGame();
  }, []);

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const guess = parseInt(currentGuess);

    if (isNaN(guess) || guess < 1 || guess > 100) {
      setMessage('❗ Please enter a number between 1 and 100.');
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    setHistory([guess, ...history]);

    if (guess === targetNumber) {
      setMessage(`🎉 Correct! It was ${targetNumber}!`);
      setIsGameOver(true);
    } else if (guess > targetNumber) {
      setMessage('🔼 Too High');
    } else {
      setMessage('🔽 Too Low');
    }
    setCurrentGuess('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Number Guessing Game</h1>
        
        <div style={styles.displayArea}>
          <div style={{ ...styles.statusMessage, color: isGameOver ? '#059669' : '#374151' }}>
            {message}
          </div>
          <div style={styles.stats}>Attempts: <strong>{attempts}</strong></div>
        </div>

        {!isGameOver ? (
          <form onSubmit={handleGuess} style={styles.form}>
            <input
              type="number"
              value={currentGuess}
              onChange={(e) => setCurrentGuess(e.target.value)}
              placeholder="??"
              style={styles.input}
              autoFocus
            />
            <button type="submit" style={styles.guessBtn}>
              Guess
            </button>
          </form>
        ) : (
          <button onClick={initGame} style={styles.restartBtn}>
            Play Again
          </button>
        )}

        {history.length > 0 && (
          <div style={styles.historySection}>
            <h3 style={styles.historyTitle}>Your Guesses</h3>
            <div style={styles.historyList}>
              {history.map((num, i) => (
                <span key={i} style={styles.historyBadge}>{num}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
    padding: '20px',
    fontFamily: 'system-ui, sans-serif'
  },
  card: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center'
  },
  title: {
    fontSize: '1.5rem',
    color: '#1f2937',
    marginBottom: '1.5rem'
  },
  displayArea: {
    backgroundColor: '#f9fafb',
    padding: '1.5rem',
    borderRadius: '12px',
    marginBottom: '1.5rem'
  },
  statusMessage: {
    fontSize: '1.1rem',
    fontWeight: '600',
    marginBottom: '0.5rem'
  },
  stats: {
    color: '#6b7280',
    fontSize: '0.9rem'
  },
  form: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center'
  },
  input: {
    width: '80px',
    padding: '12px',
    fontSize: '1.2rem',
    borderRadius: '8px',
    border: '2px solid #e5e7eb',
    textAlign: 'center',
    outline: 'none'
  },
  guessBtn: {
    padding: '0 24px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  restartBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#059669',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  historySection: {
    marginTop: '2rem',
    borderTop: '1px solid #f3f4f6',
    paddingTop: '1rem'
  },
  historyTitle: {
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    color: '#9ca3af',
    letterSpacing: '0.05em',
    marginBottom: '0.5rem'
  },
  historyList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    justifyContent: 'center'
  },
  historyBadge: {
    backgroundColor: '#eff6ff',
    color: '#3b82f6',
    padding: '4px 10px',
    borderRadius: '99px',
    fontSize: '0.85rem',
    fontWeight: '500'
  }
};

export default App;