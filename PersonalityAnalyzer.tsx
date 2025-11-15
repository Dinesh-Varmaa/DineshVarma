import React, { useState } from 'react';
import { PersonalityResult } from '../../types';
import { analyzePersonality } from '../../services/geminiService';
import Spinner from '../ui/Spinner';
import Card from '../ui/Card';

const PersonalityAnalyzer: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<PersonalityResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError('Please write something about yourself.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const analysis = await analyzePersonality(text);
      setResult(analysis);
    } catch (err) {
      setError('Failed to analyze personality. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  const TraitMeter: React.FC<{trait: string, value: number, description: string}> = ({trait, value, description}) => (
      <div>
          <div className="flex justify-between items-center mb-1">
              <span className="font-semibold text-gray-700">{trait}</span>
              <span className="text-primary font-bold">{value}/100</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div className="bg-accent h-2.5 rounded-full" style={{ width: `${value}%` }}></div>
          </div>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
  );

  return (
    <Card className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">AI Personality Analyzer</h2>
      <p className="text-gray-600 mb-6">Write a short paragraph about yourself, your hobbies, or what you're passionate about. Our AI will analyze your text to reveal insights about your personality traits.</p>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg min-h-[150px] focus:ring-2 focus:ring-primary focus:border-transparent"
        placeholder="For example: I'm a creative person who loves hiking on weekends and building small projects with my Raspberry Pi. I enjoy collaborative environments but also need my quiet time to focus..."
      />
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="mt-4 bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-secondary transition duration-300 disabled:opacity-50"
      >
        {loading ? 'Analyzing...' : 'Analyze My Personality'}
      </button>

      {loading && <div className="mt-6"><Spinner /></div>}
      {error && <p className="mt-4 text-red-500">{error}</p>}
      
      {result && (
        <div className="mt-8 pt-6 border-t animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Your Personality Profile</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold mb-3">Big Five Traits</h4>
              <div className="space-y-4">
                <TraitMeter trait="Openness" value={result.bigFiveTraits?.Openness?.score ?? 0} description={result.bigFiveTraits?.Openness?.description ?? 'Analysis not available.'}/>
                <TraitMeter trait="Conscientiousness" value={result.bigFiveTraits?.Conscientiousness?.score ?? 0} description={result.bigFiveTraits?.Conscientiousness?.description ?? 'Analysis not available.'}/>
                <TraitMeter trait="Extraversion" value={result.bigFiveTraits?.Extraversion?.score ?? 0} description={result.bigFiveTraits?.Extraversion?.description ?? 'Analysis not available.'}/>
                <TraitMeter trait="Agreeableness" value={result.bigFiveTraits?.Agreeableness?.score ?? 0} description={result.bigFiveTraits?.Agreeableness?.description ?? 'Analysis not available.'}/>
                <TraitMeter trait="Neuroticism" value={result.bigFiveTraits?.Neuroticism?.score ?? 0} description={result.bigFiveTraits?.Neuroticism?.description ?? 'Analysis not available.'}/>
              </div>
            </div>
            <div className="space-y-6">
                <InfoBlock title="Strength Areas" items={result.strengthAreas ?? []} />
                <InfoBlock title="Communication Style" items={result.communicationStyle ? [result.communicationStyle] : []} />
                <InfoBlock title="Suitable Work Environments" items={result.suitableWorkEnvironments ?? []} />
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

const InfoBlock: React.FC<{title: string, items: string[]}> = ({title, items}) => (
    <div>
        <h4 className="text-xl font-semibold mb-2">{title}</h4>
        <div className="flex flex-wrap gap-2">
            {items.map(item => (
                <span key={item} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">{item}</span>
            ))}
        </div>
    </div>
);

export default PersonalityAnalyzer;