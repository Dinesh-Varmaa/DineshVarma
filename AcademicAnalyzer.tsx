
import React, { useState } from 'react';
import { AcademicGrades } from '../../types';
import { analyzeAcademics } from '../../services/geminiService';
import Spinner from '../ui/Spinner';
import Card from '../ui/Card';

const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "History", "Literature", "Computer Science", "Art"];

const AcademicAnalyzer: React.FC = () => {
  const [grades, setGrades] = useState<AcademicGrades>({});
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGradeChange = (subject: string, grade: string) => {
    setGrades(prev => ({...prev, [subject]: grade}));
  };

  const handleSubmit = async () => {
    if (Object.keys(grades).length === 0) {
      setError('Please enter at least one grade.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const analysis = await analyzeAcademics(grades);
      setResult(analysis);
    } catch (err) {
      setError('Failed to analyze academic performance. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Academic Performance Analyzer</h2>
      <p className="text-gray-600 mb-6">Enter your recent grades or performance level in various subjects. Our AI will suggest potential career paths based on your academic strengths.</p>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {subjects.map(subject => (
              <div key={subject}>
                  <label htmlFor={subject} className="block text-sm font-medium text-gray-700">{subject}</label>
                  <input
                    type="text"
                    id={subject}
                    onChange={e => handleGradeChange(subject, e.target.value)}
                    placeholder="e.g., A+, 92%, Good"
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  />
              </div>
          ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-secondary transition duration-300 disabled:opacity-50"
      >
        {loading ? 'Analyzing...' : 'Suggest Careers'}
      </button>

      {loading && <div className="mt-6"><Spinner /></div>}
      {error && <p className="mt-4 text-red-500">{error}</p>}
      
      {result && (
        <div className="mt-8 pt-6 border-t animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">AI-Powered Career Suggestions</h3>
          <div className="prose max-w-none p-4 bg-gray-50 rounded-lg">
            {result.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default AcademicAnalyzer;
