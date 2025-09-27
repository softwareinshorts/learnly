import React from 'react';

interface FeedbackProps {
  isCorrect: boolean;
  explanation: string;
  isVisible: boolean;
}

const Feedback: React.FC<FeedbackProps> = ({ isCorrect, explanation, isVisible }) => {
  if (!isVisible) {
    return null;
  }

  return (
    <div
      style={{
        padding: '20px',
        marginTop: '10px',
        border: `2px solid ${isCorrect ? '#4caf50' : '#f44336'}`,
        borderRadius: '5px',
        backgroundColor: isCorrect ? '#e8f5e9' : '#ffebee',
      }}
    >
      <h3 style={{ color: isCorrect ? '#4caf50' : '#f44336', margin: 0 }}>
        {isCorrect ? 'Correct!' : 'Not quite!'}
      </h3>
      <p style={{ marginTop: '10px' }}>{explanation}</p>
    </div>
  );
};

export default Feedback;