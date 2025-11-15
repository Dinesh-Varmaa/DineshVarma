import React, { useState } from 'react';
import { ResumeAnalysis } from '../../types';
import { analyzeResume } from '../../services/geminiService';
import Spinner from '../ui/Spinner';
import Card from '../ui/Card';

const ResumeAnalyzer: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError('Please paste your resume text.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const analysis = await analyzeResume(text);
      setResult(analysis);
    } catch (err) {
      setError('Failed to analyze resume. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">AI Resume Analyzer</h2>
      <p className="text-gray-600 mb-6">Paste your resume content below. Our AI will extract key details, provide improvement tips, and suggest matching careers.</p>
      
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg min-h-[300px] focus:ring-2 focus:ring-primary focus:border-transparent"
        placeholder="Paste your resume here..."
      />
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-secondary transition duration-300 disabled:opacity-50"
      >
        {loading ? 'Analyzing...' : 'Analyze My Resume'}
      </button>

      {loading && <div className="mt-6"><Spinner /></div>}
      {error && <p className="mt-4 text-red-500">{error}</p>}
      
      {result && (
        <div className="mt-8 pt-6 border-t animate-fade-in grid md:grid-cols-2 gap-8">
          <div>
            <AnalysisSection title="Extracted Skills" items={result.extractedSkills ?? []} />
            <AnalysisSection title="Key Achievements" items={result.keyAchievements ?? []} />
            <AnalysisSection title="Recommended Careers" items={result.recommendedCareers ?? []} />
          </div>
          <div>
            <AnalysisSection title="Suggested Improvements" items={result.suggestedImprovements ?? []} itemClassName="bg-yellow-100 text-yellow-800" />
            <div className="mt-6">
                <h4 className="text-xl font-semibold mb-2">Work Experience</h4>
                <div className="space-y-4">
                {(result.extractedExperience ?? []).map(exp => (
                    <div key={exp.title + exp.company} className="p-3 bg-gray-100 rounded-lg">
                        <p className="font-bold text-gray-800">{exp.title}</p>
                        <p className="text-gray-600">{exp.company} | {exp.duration}</p>
                    </div>
                ))}
                </div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

const AnalysisSection: React.FC<{title: string, items: string[], itemClassName?: string}> = ({title, items, itemClassName="bg-blue-100 text-blue-800"}) => (
    <div className="mb-6">
        <h4 className="text-xl font-semibold mb-2">{title}</h4>
        <div className="flex flex-wrap gap-2">
            {items.map(item => (
                <span key={item} className={`px-3 py-1 rounded-full text-sm font-medium ${itemClassName}`}>{item}</span>
            ))}
        </div>
    </div>
);


export default ResumeAnalyzer;