
import React, { useState } from 'react';
import { Question, AssessmentAnswers } from '../../types';
import Card from '../ui/Card';

const questions: Question[] = [
  { id: 'q1', text: 'Which of these activities do you enjoy the most?', type: 'mcq', options: ['Solving complex problems', 'Creating art or designs', 'Working with people', 'Organizing data and details'] },
  { id: 'q2', text: 'On a scale of 1 to 5, how much do you enjoy working in a team?', type: 'rating' },
  { id: 'q3', text: 'What type of work environment do you prefer?', type: 'mcq', options: ['A quiet, focused office', 'A busy, collaborative space', 'Working remotely', 'A hands-on workshop or lab'] },
  { id: 'q4', text: 'On a scale of 1 to 5, how comfortable are you with public speaking?', type: 'rating' },
  { id: 'q5', text: 'Which subject area are you most passionate about?', type: 'mcq', options: ['Technology and Engineering', 'Arts and Humanities', 'Business and Finance', 'Health and Life Sciences'] },
];

interface AssessmentWizardProps {
  onComplete: (answers: AssessmentAnswers) => void;
}

const AssessmentWizard: React.FC<AssessmentWizardProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});

  const handleAnswer = (questionId: string, answer: string | number) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const nextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(answers);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <Card className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Career Assessment</h2>
      <p className="text-gray-600 mb-6">Answer a few questions to help us understand your interests and skills.</p>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
        <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="min-h-[200px]">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">{currentQuestion.text}</h3>
        {currentQuestion.type === 'mcq' && currentQuestion.options && (
          <div className="space-y-3">
            {currentQuestion.options.map(option => (
              <label key={option} className={`flex items-center p-4 border rounded-lg cursor-pointer ${answers[currentQuestion.id] === option ? 'bg-blue-100 border-primary' : 'border-gray-300'}`}>
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option}
                  checked={answers[currentQuestion.id] === option}
                  onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                  className="form-radio h-5 w-5 text-primary"
                />
                <span className="ml-3 text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        )}
        {currentQuestion.type === 'rating' && (
          <div className="flex justify-center items-center space-x-4 my-6">
            <span className="text-gray-600">Disagree</span>
            {[1, 2, 3, 4, 5].map(rating => (
              <label key={rating} className={`w-12 h-12 flex items-center justify-center rounded-full cursor-pointer text-lg font-bold transition-transform transform hover:scale-110 ${answers[currentQuestion.id] === rating ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={rating}
                  checked={answers[currentQuestion.id] === rating}
                  onChange={(e) => handleAnswer(currentQuestion.id, parseInt(e.target.value))}
                  className="hidden"
                />
                {rating}
              </label>
            ))}
            <span className="text-gray-600">Agree</span>
          </div>
        )}
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className="bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded disabled:opacity-50"
        >
          Back
        </button>
        <button
          onClick={nextStep}
          disabled={!answers[currentQuestion.id]}
          className="bg-primary text-white font-bold py-2 px-4 rounded disabled:opacity-50"
        >
          {currentStep === questions.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </Card>
  );
};

export default AssessmentWizard;
