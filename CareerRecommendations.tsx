
import React, { useState, useEffect } from 'react';
import { AssessmentAnswers, CareerRecommendation } from '../../types';
import { analyzeAssessment } from '../../services/geminiService';
import Spinner from '../ui/Spinner';
import CareerDetail from './CareerDetail';

interface CareerRecommendationsProps {
  assessmentAnswers: AssessmentAnswers | null;
}

const CareerRecommendations: React.FC<CareerRecommendationsProps> = ({ assessmentAnswers }) => {
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<CareerRecommendation | null>(null);

  useEffect(() => {
    if (assessmentAnswers) {
      const fetchRecommendations = async () => {
        try {
          setLoading(true);
          const result = await analyzeAssessment(assessmentAnswers);
          setRecommendations(result);
        } catch (err) {
          setError('Failed to fetch career recommendations. Please try again.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchRecommendations();
    }
  }, [assessmentAnswers]);

  if (!assessmentAnswers) {
    return (
      <div className="text-center p-8 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800">No Assessment Found</h2>
        <p className="text-gray-600 mt-2">Please complete the career assessment to see your personalized recommendations.</p>
      </div>
    );
  }

  if (loading) return <div className="flex justify-center mt-10"><Spinner /></div>;
  if (error) return <div className="text-center text-red-500 mt-10">{error}</div>;

  if (selectedCareer) {
    return <CareerDetail career={selectedCareer} onBack={() => setSelectedCareer(null)} />;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Top Career Recommendations</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec) => (
          <div key={rec.careerName} className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer" onClick={() => setSelectedCareer(rec)}>
            <div>
              <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-bold text-primary mb-2">{rec.careerName}</h3>
                  <div className="text-right">
                      <p className="text-xs text-gray-500">Match Score</p>
                      <p className="text-2xl font-bold text-green-600">{rec.compatibilityScore}%</p>
                  </div>
              </div>
              <p className="text-gray-600 mb-4">{rec.justification}</p>
            </div>
            <button className="w-full mt-4 bg-accent text-white font-semibold py-2 px-4 rounded-lg hover:bg-secondary transition-colors">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerRecommendations;
