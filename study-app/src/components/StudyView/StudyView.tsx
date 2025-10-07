import React, { useState } from 'react';
import { File, WordClassification } from '../../App';
import { AIConfig } from '../Settings/Settings';
import WordPopup from '../WordPopup/WordPopup';
import '../WordPopup/WordPopup.css';
import './StudyView.css';

interface StudyViewProps {
  file: File;
  aiConfig: AIConfig | null;
  wordClassifications: WordClassification;
  classifyWord: (word: string, classification: 'learning' | 'learnt') => void;
}

const StudyView: React.FC<StudyViewProps> = ({ file, aiConfig, wordClassifications, classifyWord }) => {
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [definition, setDefinition] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleWordClick = async (word: string) => {
    if (!word) return;
    if (!aiConfig || !aiConfig.proxyUrl) {
      alert('Please configure the AI proxy URL in the settings.');
      return;
    }

    setSelectedWord(word);
    setLoading(true);

    try {
      const response = await fetch(aiConfig.proxyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${aiConfig.apiKey}`,
        },
        body: JSON.stringify({
          model: aiConfig.model,
          messages: [
            {
              role: 'user',
              content: `Provide a simple JSON object with "meaning", "translation" (to English), and "example" for the Japanese word: ${word}`,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch definition');
      }

      const data = await response.json();
      const content = JSON.parse(data.choices[0].message.content);
      setDefinition(content);
    } catch (error) {
      console.error(error);
      alert('Failed to fetch definition.');
    } finally {
      setLoading(false);
    }
  };

  const handleClosePopup = () => {
    setSelectedWord(null);
    setDefinition(null);
  };

  const handleClassify = (word: string, classification: 'learning' | 'learnt') => {
    classifyWord(word, classification);
    handleClosePopup();
  };

  const getWordClass = (word: string) => {
    const classification = wordClassifications[word];
    if (classification) {
      return `word ${classification}`;
    }
    return 'word';
  };

  return (
    <div>
      <div style={{ border: '1px solid #ccc', padding: '10px', minHeight: '300px' }}>
        {file.content.split(/(\s+)/).map((word, index) => (
          <span key={index} className={getWordClass(word.trim())} onClick={() => handleWordClick(word.trim())}>
            {word}
          </span>
        ))}
      </div>
      {selectedWord && (
        <WordPopup
          word={selectedWord}
          definition={loading ? { meaning: 'Loading...', translation: 'Loading...', example: 'Loading...' } : definition}
          onClose={handleClosePopup}
          onClassify={handleClassify}
        />
      )}
    </div>
  );
};

export default StudyView;