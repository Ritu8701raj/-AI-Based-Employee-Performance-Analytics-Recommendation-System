import { useState } from 'react';
import api from '../services/api';
import { Sparkles } from 'lucide-react';

const AIRecommendationDisplay = ({ employeeId, employeeName }) => {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRecommendation = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/ai/recommend', { employeeId });
      if (res.data.success) {
        setRecommendation(res.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch AI recommendation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel" style={{ marginTop: '1rem', border: '1px solid var(--accent-primary)' }}>
      <div className="flex-between" style={{ marginBottom: '1rem' }}>
        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
          <Sparkles color="var(--accent-primary)" size={20} />
          AI Analysis for {employeeName}
        </h4>
        <button onClick={fetchRecommendation} className="btn btn-primary" disabled={loading} style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>
          {loading ? 'Analyzing...' : (recommendation ? 'Refresh Analysis' : 'Generate Analysis')}
        </button>
      </div>

      {error && <div className="badge badge-yellow">{error}</div>}

      {recommendation && (
        <div className="fade-in" style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px' }}>
            <span className="text-muted" style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Ranking</span>
            <span className={`badge ${recommendation.employeeRanking === 'Top Performer' ? 'badge-green' : (recommendation.employeeRanking === 'Average' ? 'badge-blue' : 'badge-yellow')}`}>
              {recommendation.employeeRanking}
            </span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px' }}>
            <span className="text-muted" style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Promotion Recommendation</span>
            <p style={{ margin: 0 }}>{recommendation.promotionRecommendation}</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px' }}>
            <span className="text-muted" style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Training Suggestions</span>
            <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
              {recommendation.trainingSuggestions.map((suggestion, idx) => (
                <li key={idx}>{suggestion}</li>
              ))}
            </ul>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px' }}>
            <span className="text-muted" style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Feedback</span>
            <p style={{ margin: 0 }}>{recommendation.aiFeedbackGeneration}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRecommendationDisplay;
