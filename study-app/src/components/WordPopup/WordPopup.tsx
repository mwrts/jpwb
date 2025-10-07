import React from 'react';

interface WordPopupProps {
  word: string;
  definition: {
    meaning: string;
    translation: string;
    example: string;
  };
  onClose: () => void;
  onClassify: (word: string, classification: 'learning' | 'learnt') => void;
}

const WordPopup: React.FC<WordPopupProps> = ({ word, definition, onClose, onClassify }) => {
  return (
    <div className="word-popup-overlay">
      <div className="word-popup">
        <h2>{word}</h2>
        <p><strong>Meaning:</strong> {definition.meaning}</p>
        <p><strong>Translation:</strong> {definition.translation}</p>
        <p><strong>Example:</strong> {definition.example}</p>
        <div>
          <button onClick={() => onClassify(word, 'learning')}>Mark as Learning</button>
          <button onClick={() => onClassify(word, 'learnt')}>Mark as Learnt</button>
        </div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default WordPopup;