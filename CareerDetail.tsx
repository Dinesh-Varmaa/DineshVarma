import React, { useState, useEffect } from 'react';
import { CareerRecommendation, CareerDetails, LearningStep } from '../../types';
import { getCareerDetails, getLearningPathway } from '../../services/geminiService';
import Spinner from '../ui/Spinner';
import Card from '../ui/Card';
import { SparklesIcon, LightBulbIcon, BookOpenIcon, TrophyIcon } from '../ui/Icons';


interface CareerDetailProps {
  career: CareerRecommendation;
  onBack: () => void;
}

const CareerDetail: React.FC<CareerDetailProps> = ({ career, onBack }) => {
  const [details, setDetails] = useState<CareerDetails | null>(null);
  const [pathway, setPathway] = useState<LearningStep[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const [detailsResult, pathwayResult] = await Promise.all([
          getCareerDetails(career.careerName),
          getLearningPathway(career.careerName),
        ]);
        setDetails(detailsResult);
        setPathway(pathwayResult);
      } catch (err) {
        setError('Failed to fetch career details. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [career.careerName]);

  const StatCard: React.FC<{ title: string; value: string | undefined }> = ({ title, value }) => (
    <div className="bg-blue-50 p-4 rounded-lg text-center">
        <p className="text-sm text-blue-600 font-semibold">{title}</p>
        <p className="text-xl font-bold text-primary">{value || 'N/A'}</p>
    </div>
  );

  return (
    <div>
      <button onClick={onBack} className="mb-6 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded hover:bg-gray-300">
        &larr; Back to Recommendations
      </button>
      
      <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
        <h2 className="text-4xl font-extrabold text-primary mb-2">{career.careerName}</h2>
        <div className="text-lg font-semibold text-green-600 mb-4">Compatibility Score: {career.compatibilityScore}%</div>
        <p className="text-gray-600">{career.justification}</p>
      </div>

      {loading && <div className="flex justify-center mt-10"><Spinner /></div>}
      {error && <div className="text-center text-red-500 mt-10">{error}</div>}

      {details && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Career Insights</h3>
                <p className="text-gray-700 mb-6">{details.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard title="Salary Range" value={details.averageSalaryRange} />
                    <StatCard title="Growth Potential" value={details.growthPotential} />
                    <StatCard title="Difficulty" value={details.careerDifficulty} />
                    <StatCard title="Future Scope" value={details.futureScope} />
                </div>
            </Card>

            {pathway && (
              <Card>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Learning Pathway</h3>
                <div className="relative pl-8">
                  {/* Vertical line */}
                  <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-gray-200" aria-hidden="true"></div>
              
                  {(pathway || []).map((step, index) => (
                    <div key={step.step} className="relative mb-10 last:mb-0">
                      {/* Step Circle */}
                      <div className="absolute left-0 top-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm ring-8 ring-white">
                        {step.step}
                      </div>
              
                      {/* Content */}
                      <div className="pl-6">
                        <h4 className="font-bold text-lg text-primary">{step.title}</h4>
                        <p className="text-gray-700 mt-1 mb-3">{step.description}</p>
                        
                        {step.resources?.length > 0 && (
                          <div className="mb-3">
                            <h5 className="font-semibold text-sm text-gray-600 mb-2 flex items-center">
                              <BookOpenIcon className="w-4 h-4 mr-2 text-gray-500" />
                              Recommended Courses
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {step.resources.map(r => (
                                <span key={r.name} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                                  {r.name} <span className="font-normal text-blue-600">({r.platform})</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
              
                        {step.certifications?.length > 0 && (
                          <div>
                            <h5 className="font-semibold text-sm text-gray-600 mb-2 flex items-center">
                              <TrophyIcon className="w-4 h-4 mr-2 text-gray-500" />
                              Suggested Certifications
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {step.certifications.map(cert => (
                                <span key={cert} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                                  {cert}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center"><SparklesIcon className="text-accent mr-2"/> Your Matching Skills</h3>
              <ul className="space-y-2">
                {career.existingSkills.map(skill => <li key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">{skill}</li>)}
              </ul>
            </Card>
            <Card>
              <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center"><LightBulbIcon className="text-yellow-500 mr-2"/> Skills to Develop</h3>
              <ul className="space-y-2">
                {career.requiredSkills.filter(s => !career.existingSkills.includes(s)).map(skill => <li key={skill} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">{skill}</li>)}
              </ul>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerDetail;