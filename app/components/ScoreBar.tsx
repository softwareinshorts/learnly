import React from 'react';

interface ScoreBarProps {
  score: number;
  totalQuestions: number;
  currentQuestionIndex: number;
}

const ScoreBar: React.FC<ScoreBarProps> = ({ score, totalQuestions, currentQuestionIndex }) => {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <div style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Score: {score}</span>
        <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
      </div>
      <div style={{ width: '100%', backgroundColor: '#e0e0e0', borderRadius: '5px', marginTop: '5px' }}>
        <div
          style={{
            width: `${progress}%`,
            height: '20px',
            backgroundColor: '#4caf50',
            borderRadius: '5px',
            transition: 'width 0.5s ease-in-out',
          }}
        />
      </div>
    </div>
  );
};

export default ScoreBar;