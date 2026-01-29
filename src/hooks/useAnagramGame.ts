import { useState, useEffect, useCallback } from 'react';
import { WORD_LIST } from '../data/wordList';

export type Letter = {
  id: string;
  char: string;
};

export const useAnagramGame = (
  onGameFinish: (score: number) => void,
  initialTime: number = 60
) => {
  const [targetWord, setTargetWord] = useState<string>('');
  const [availableLetters, setAvailableLetters] = useState<Letter[]>([]);
  const [selectedLetters, setSelectedLetters] = useState<Letter[]>([]);
  const [timeLeft, setTimeLeft] = useState<number>(initialTime);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Helper to shuffle array
  const shuffle = (array: any[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const startGame = useCallback(() => {
    const randomWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    setTargetWord(randomWord);
    
    // Create letter objects with unique IDs
    const letters: Letter[] = randomWord.split('').map((char, index) => ({
      id: `${char}-${index}-${Date.now()}`,
      char
    }));
    
    setAvailableLetters(shuffle(letters));
    setSelectedLetters([]);
    setTimeLeft(initialTime);
    setIsPlaying(true);
  }, [initialTime]);

  // Initial start
  useEffect(() => {
    startGame();
  }, [startGame]);

  // Timer logic
  useEffect(() => {
    if (!isPlaying) return;

    if (timeLeft <= 0) {
      handleFinish(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isPlaying]);

  const handleLetterSelect = (letter: Letter) => {
    setAvailableLetters((prev) => prev.filter((l) => l.id !== letter.id));
    setSelectedLetters((prev) => [...prev, letter]);
  };

  const handleLetterDeselect = (letter: Letter) => {
    setSelectedLetters((prev) => prev.filter((l) => l.id !== letter.id));
    setAvailableLetters((prev) => [...prev, letter]);
  };

  const handleReset = () => {
    const allLetters = [...selectedLetters, ...availableLetters];
    // We want to keep the shuffled order roughly or just put checked ones back?
    // Let's just put them back into available and maybe not re-shuffle or re-shuffle.
    // For simplicity, let's just dump them back.
    setAvailableLetters(allLetters);
    setSelectedLetters([]);
  };

  const handleFinish = (success: boolean) => {
    setIsPlaying(false);
    let finalScore = 0;
    if (success) {
      // Score calculation: length of word * 10 + time left
      finalScore = (targetWord.length * 10) + timeLeft;
    }
    onGameFinish(finalScore);
  };

  const handleSubmit = () => {
    const currentWord = selectedLetters.map(l => l.char).join('');
    if (currentWord === targetWord) {
      handleFinish(true);
    } else {
      // Wrong word logic (could add visual feedback here)
      alert("Incorrect word! Try again.");
      handleReset();
    }
  };

  return {
    availableLetters,
    selectedLetters,
    timeLeft,
    handleLetterSelect,
    handleLetterDeselect,
    handleReset,
    handleSubmit,
    targetWord, // Exposed for debugging or cheat modes if needed
    nextRound: startGame 
  };
};
