"use client";

import React, { useState } from 'react';
import { level1 } from '@/app/data/level1';
import ScoreBar from './ScoreBar';
import QuestionArea from './QuestionArea';
import AnswerArea from './AnswerArea';
import Feedback from './Feedback';
import Navigation from './Navigation';

const Game = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const questions = level1;
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 10);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  };

  const getExplanation = () => {
    if (!isAnswered || !selectedAnswer) return '';
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    if (isCorrect) {
      return currentQuestion.explanations.correct;
    } else {
      return currentQuestion.explanations.incorrect[selectedAnswer] || "That's not the right type of word.";
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <Navigation />
      <ScoreBar
        score={score}
        totalQuestions={questions.length}
        currentQuestionIndex={currentQuestionIndex}
      />
      <div style={{ padding: '20px' }}>
        <QuestionArea
          questionText={currentQuestion.questionText}
          sentence={currentQuestion.sentence}
        />
        <AnswerArea
          questionType={currentQuestion.questionType as 'multiple-choice' | 'word-selection'}
          options={currentQuestion.options}
          sentence={currentQuestion.sentence}
          selectedAnswer={selectedAnswer}
          isAnswered={isAnswered}
          correctAnswer={currentQuestion.correctAnswer}
          onAnswerSelect={handleAnswerSelect}
        />
        {isAnswered && (
          <Feedback
            isVisible={isAnswered}
            isCorrect={selectedAnswer === currentQuestion.correctAnswer}
            explanation={getExplanation()}
          />
        )}
        {isAnswered && currentQuestionIndex < questions.length - 1 && (
          <button
            onClick={handleNextQuestion}
            style={{
              display: 'block',
              width: '100%',
              padding: '15px',
              fontSize: '18px',
              marginTop: '20px',
              cursor: 'pointer',
              backgroundColor: '#1a73e8',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
            }}
          >
            Next
          </button>
        )}
        {isAnswered && currentQuestionIndex === questions.length - 1 && (
           <div style={{padding: '20px', textAlign: 'center', marginTop: '20px'}}>
            <h2>Level Complete!</h2>
            <p>Your final score is: {score}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Game;