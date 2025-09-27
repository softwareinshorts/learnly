import React from 'react';

interface AnswerAreaProps {
  questionType: 'multiple-choice' | 'word-selection';
  options: string[];
  sentence: string;
  selectedAnswer: string | null;
  isAnswered: boolean;
  correctAnswer: string;
  onAnswerSelect: (answer: string) => void;
}

const AnswerArea: React.FC<AnswerAreaProps> = ({
  questionType,
  options,
  sentence,
  selectedAnswer,
  isAnswered,
  correctAnswer,
  onAnswerSelect,
}) => {
  const getButtonColor = (option: string) => {
    if (!isAnswered) {
      return '#f0f0f0'; // Default color
    }
    if (option === correctAnswer) {
      return '#4caf50'; // Green for correct
    }
    if (option === selectedAnswer) {
      return '#f44336'; // Red for incorrect selection
    }
    return '#f0f0f0'; // Default for others
  };

  return (
    <div style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      {questionType === 'multiple-choice' &&
        options.map((option) => (
          <button
            key={option}
            onClick={() => onAnswerSelect(option)}
            disabled={isAnswered}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              cursor: 'pointer',
              backgroundColor: getButtonColor(option),
              color: isAnswered && (option === correctAnswer || option === selectedAnswer) ? 'white' : 'black',
              border: '1px solid #ccc',
              borderRadius: '5px',
            }}
          >
            {option}
          </button>
        ))}

      {questionType === 'word-selection' &&
        sentence.split(' ').map((word, index) => (
          <button
            key={`${word}-${index}`}
            onClick={() => onAnswerSelect(word.replace(/[.,]/g, ''))}
            disabled={isAnswered}
            style={{
              padding: '5px 10px',
              fontSize: '18px',
              cursor: 'pointer',
              backgroundColor: getButtonColor(word.replace(/[.,]/g, '')),
              color: isAnswered && (word.replace(/[.,]/g, '') === correctAnswer || word.replace(/[.,]/g, '') === selectedAnswer) ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
            }}
          >
            {word}
          </button>
        ))}
    </div>
  );
};

export default AnswerArea;