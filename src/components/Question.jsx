import { useState, useEffect } from 'react';

function Question({ choices }) {
  const [questionData, setQuestionData] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  useEffect(() => {
    getQuestion();
  }, []);

  const getQuestion = async () => {
    try {
      const response = await fetch(
        `https://opentdb.com/api.php?amount=1&category=${choices.category}&difficulty=${choices.difficulty}&type=multiple`
      );

      if (!response.ok) throw new Error('Failed to fetch question');

      const data = await response.json();
      const question = data.results[0];

      const allAnswers = [...question.incorrect_answers, question.correct_answer];
      const shuffledAnswers = allAnswers.sort(() => Math.random() - 0.5);

      setQuestionData({ ...question, shuffledAnswers });
    } catch (error) {
      setError(error.message);
    }
  };

  const handleAnswerChange = (e) => {
    setSelectedAnswer(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedAnswer) {
      setError('Please select an answer!');
      return;
    }

    setError('');
    setSubmitted(true);
    setIsCorrect(selectedAnswer === questionData.correct_answer);
  };

  const resetQuiz = () => {
    window.location.reload(); 
  };

  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!questionData) return <p>Loading your question, bestie...</p>;

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Hi {choices.userName}! Here's your question:</h2>
      <p dangerouslySetInnerHTML={{ __html: questionData.question }}></p>

      <form onSubmit={handleSubmit}>
        {questionData.shuffledAnswers.map((answer, index) => (
          <div key={index}>
            <input
              type="radio"
              id={`answer-${index}`}
              name="quiz-answer"
              value={answer}
              checked={selectedAnswer === answer}
              onChange={handleAnswerChange}
            />
            <label htmlFor={`answer-${index}`} dangerouslySetInnerHTML={{ __html: answer }} />
          </div>
        ))}
        <br />
        <button type="submit">Submit Answer</button>
      </form>

      {submitted && (
        <div style={{ marginTop: '20px' }}>
          {isCorrect ? (
            <p style={{ color: 'green' }}> Yay! {choices.userName}, your answer is correct!</p>
          ) 
          : 
          (
            <p style={{ color: 'red' }}>
              That is incorrect! The correct answer is :{' '}
              <strong dangerouslySetInnerHTML={{ __html: questionData.correct_answer }} />
            </p>
          )}
          <button onClick={resetQuiz} style={{ marginTop: '10px' }}>
            Try Another Question
          </button>
        </div>
      )}
    </div>
  );
}

export default Question;




