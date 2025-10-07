
import React, { useState } from 'react';
import { getTravelRecommendation } from '../services/geminiService';
import { SparklesIcon } from './Icons';

interface AITripPlannerProps {
  city: string;
}

const AITripPlanner: React.FC<AITripPlannerProps> = ({ city }) => {
  const [recommendation, setRecommendation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleGetRecommendation = async () => {
    if (!city) {
        setError('يرجى تحديد وجهة أولاً للحصول على خطة سفر.');
        setIsOpen(true);
        return;
    }
    setIsLoading(true);
    setError('');
    setIsOpen(true);
    try {
      const result = await getTravelRecommendation(city);
      setRecommendation(result);
    } catch (e) {
      setError('حدث خطأ غير متوقع.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="my-6 text-center">
      <button
        onClick={handleGetRecommendation}
        disabled={isLoading}
        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 transition-all"
      >
        <SparklesIcon className="w-5 h-5 mr-2" />
        {isLoading ? 'جاري التفكير...' : `احصل على خطة سفر بالذكاء الاصطناعي لمدينة ${city || 'وجهتك'}`}
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity" onClick={() => setIsOpen(false)}>
          <div className="bg-white rounded-lg shadow-2xl p-8 max-w-2xl w-full mx-4 transform transition-all text-right" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">خطة سفر مقترحة لمدينة {city}</h2>
            <div className="max-h-96 overflow-y-auto pr-4">
              {isLoading && (
                 <div className="flex justify-center items-center h-40">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                 </div>
              )}
              {error && <p className="text-red-500">{error}</p>}
              {recommendation && (
                <div className="prose prose-sm max-w-none whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: recommendation.replace(/\n/g, '<br />') }} />
              )}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-6 px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition duration-300"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AITripPlanner;
