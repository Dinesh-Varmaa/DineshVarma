
import React, { useState, useEffect } from 'react';
import { getMarketTrends } from '../../services/geminiService';
import Spinner from '../ui/Spinner';
import Card from '../ui/Card';

interface Source {
    uri: string;
    title: string;
}

const MarketTrends: React.FC = () => {
  const [trends, setTrends] = useState<string | null>(null);
  const [sources, setSources] = useState<Source[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        setLoading(true);
        const { text, sources } = await getMarketTrends();
        setTrends(text);
        setSources(sources);
      } catch (err) {
        setError('Failed to fetch market trends. Please try again.');
        console.error(err);
      } finally {
        // FIX: Removed erroneous setLoading(true) call.
        setLoading(false);
      }
    };
    fetchTrends();
  }, []);

  return (
    <Card className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Real-Time Job Market Trends</h2>
      <p className="text-gray-600 mb-6">Powered by Google Search, this is an up-to-date look at what's happening in the job market right now.</p>
      
      {loading && <div className="mt-6"><Spinner /></div>}
      {error && <p className="mt-4 text-red-500">{error}</p>}

      {trends && (
        <div className="prose max-w-none animate-fade-in">
            {trends.split('\n').map((paragraph, index) => {
                if(paragraph.startsWith('*')) {
                    return <li key={index}>{paragraph.substring(1).trim()}</li>
                }
                if(paragraph.match(/^\d\./)) {
                    return <li key={index}>{paragraph.substring(2).trim()}</li>
                }
                return <p key={index}>{paragraph}</p>
            })}
        </div>
      )}
      {sources.length > 0 && (
          <div className="mt-8 pt-6 border-t">
              <h3 className="text-xl font-semibold mb-3">Sources</h3>
              <ul className="space-y-2">
                  {sources.map((source, index) => (
                      <li key={index}>
                          <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            {index+1}. {source.title}
                          </a>
                      </li>
                  ))}
              </ul>
          </div>
      )}

    </Card>
  );
};

export default MarketTrends;