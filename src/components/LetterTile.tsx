import styles from './LetterTile.module.css';

interface LetterTileProps {
  letter: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export const LetterTile = ({ letter, isSelected = false, onClick }: LetterTileProps) => {
  return (
    <div 
      className={`${styles.tile} ${isSelected ? styles.selected : ''}`}
      onClick={onClick}
    >
      {letter.toUpperCase()}
    </div>
  );
};
