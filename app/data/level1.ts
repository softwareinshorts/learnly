export const level1 = [
  {
    id: 1,
    level: 1,
    questionType: 'multiple-choice',
    questionText: 'Which word in the following sentence is an adjective of quality?',
    sentence: 'Rohan ate a delicious samosa.',
    options: ['Rohan', 'ate', 'delicious', 'samosa'],
    correctAnswer: 'delicious',
    explanations: {
      correct: 'You got it! "Delicious" is correct because it describes the quality or taste of the noun "samosa". It answers the question "What kind of samosa?"',
      incorrect: {
        'Rohan': '"Rohan" is a proper noun, the name of the person doing the action.',
        'ate': '"ate" is the verb. It describes the action Rohan is doing.',
        'samosa': '"samosa" is a noun. It is the thing being described.'
      }
    }
  },
  {
    id: 2,
    level: 1,
    questionType: 'word-selection',
    questionText: 'Click on the adjective in the sentence below.',
    sentence: 'Priya wore a beautiful sari to the Diwali party.',
    options: ['Priya', 'wore', 'a', 'beautiful', 'sari', 'to', 'the', 'Diwali', 'party'],
    correctAnswer: 'beautiful',
    explanations: {
      correct: 'Excellent! "Beautiful" describes the appearance of the "sari," so it is the adjective.',
      incorrect: {
        'Priya': '"Priya" is a proper noun.',
        'wore': '"wore" is the verb, describing an action.',
        'a': '"a" is an article.',
        'sari': '"sari" is a noun, the object being described.',
        'to': '"to" is a preposition.',
        'the': '"the" is an article.',
        'Diwali': '"Diwali" is a proper noun, the name of a festival.',
        'party': '"party" is a noun.'
      }
    }
  },
  {
    id: 3,
    level: 1,
    questionType: 'multiple-choice',
    questionText: 'Which word is an adjective describing the weather?',
    sentence: 'It was a sunny day at the cricket match in Mumbai.',
    options: ['sunny', 'day', 'cricket', 'Mumbai'],
    correctAnswer: 'sunny',
    explanations: {
      correct: 'Correct! "Sunny" describes the kind of "day" it was, making it the adjective.',
      incorrect: {
        'day': '"day" is a noun.',
        'cricket': '"cricket" is a noun referring to the sport.',
        'Mumbai': '"Mumbai" is a proper noun, the name of the city.'
      }
    }
  },
  {
    id: 4,
    level: 1,
    questionType: 'word-selection',
    questionText: 'Click on the adjective in the sentence below.',
    sentence: 'The brave soldier guarded the Himalayan border.',
    options: ['The', 'brave', 'soldier', 'guarded', 'the', 'Himalayan', 'border'],
    correctAnswer: 'brave',
    explanations: {
      correct: 'Great job! "Brave" describes a quality of the "soldier," so it is an adjective. Note: "Himalayan" can also act as an adjective here!',
      incorrect: {
        'The': '"The" is an article.',
        'soldier': '"soldier" is a noun.',
        'guarded': '"guarded" is a verb.',
        'the': '"the" is an article.',
        'Himalayan': '"Himalayan" can be an adjective, but "brave" is an adjective of quality.',
        'border': '"border" is a noun.'
      }
    }
  },
  {
    id: 5,
    level: 1,
    questionType: 'multiple-choice',
    questionText: 'Which word in the sentence is an adjective?',
    sentence: 'Ananya drank sweet lassi.',
    options: ['Ananya', 'drank', 'sweet', 'lassi'],
    correctAnswer: 'sweet',
    explanations: {
      correct: 'Perfect! "Sweet" describes the taste of the "lassi," so it is the adjective.',
      incorrect: {
        'Ananya': '"Ananya" is a proper noun.',
        'drank': '"drank" is the verb.',
        'lassi': '"lassi" is a noun.'
      }
    }
  }
];