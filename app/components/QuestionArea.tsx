import React from 'react';

interface QuestionAreaProps {
  questionText: string;
  sentence: string;
}

const QuestionArea: React.FC<QuestionAreaProps> = ({ questionText, sentence }) => {
  return (
    <div style={{ padding: '20px' }}>
      <p style={{ fontStyle: 'italic' }}>{questionText}</p>
      <h2 style={{ marginTop: '10px' }}>{sentence}</h2>
    </div>
  );
};

export default QuestionArea;