'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { parseStory } from '@/lib/parser';
import { detectGaps } from '@/lib/analyzer';
import { generateQuestions } from '@/lib/questions';
import PipelineStepper from '@/components/PipelineStepper';

export default function AnalysisPage() {
  const { id } = useParams();
  const [rawStory, setRawStory] = useState('As a Customer, I want to view my order history so that I can track my purchases.');
  const [model, setModel] = useState({ actor: '', goal: '', benefit: '' });
  const [gaps, setGaps] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [isParsing, setIsParsing] = useState(false);

  const handleParse = () => {
    setIsParsing(true);
    // Simulate a short delay for better UX feel
    setTimeout(() => {
      const parsed = parseStory(rawStory);
      setModel(parsed);
      const detectedGaps = detectGaps(parsed);
      setGaps(detectedGaps);
      setQuestions(generateQuestions(detectedGaps));
      setIsParsing(false);
    }, 300);
  };

  const handleReset = () => {
    setRawStory('');
    setModel({ actor: '', goal: '', benefit: '' });
    setGaps([]);
    setQuestions([]);
  };

  useEffect(() => {
    // Initial parse on load
    handleParse();
  }, []);

  return (
    <div className="content-wrapper animate-slide-up">
      <div className="mb-8">
        <PipelineStepper currentPhase="discovery" onPhaseChange={() => {}} />
      </div>

      <div className="grid-2">
        {/* Left: Input */}
        <div className="flex-col gap-4">
          <h2 className="heading-lg" style={{ fontSize: '1.25rem' }}>User Story Input</h2>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <textarea
              className="input-studio w-full"
              style={{ height: '300px', border: 'none', background: 'transparent' }}
              value={rawStory}
              onChange={(e) => setRawStory(e.target.value)}
              placeholder="Enter your User Story here..."
            />
          </div>
          <div className="flex-row gap-4">
            <button 
              className="btn-secondary"
              onClick={handleReset}
            >
              Reset
            </button>
            <button 
              className="btn-primary"
              onClick={handleParse}
              disabled={isParsing}
            >
              {isParsing ? 'Parsing...' : 'Parse Story'}
            </button>
          </div>
        </div>

        {/* Right: Model & Insights */}
        <div className="flex-col gap-4">
          <h2 className="heading-lg" style={{ fontSize: '1.25rem' }}>Requirement Model</h2>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div className="flex-col gap-8">
              <div className="flex-col gap-2">
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>Actor</label>
                <input 
                  className="input-studio"
                  value={model.actor}
                  onChange={(e) => setModel({...model, actor: e.target.value})}
                />
              </div>

              <div className="flex-col gap-2">
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>Goal</label>
                <textarea 
                  className="input-studio"
                  style={{ height: '80px' }}
                  value={model.goal}
                  onChange={(e) => setModel({...model, goal: e.target.value})}
                />
              </div>

              <div className="flex-col gap-2">
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>Benefit</label>
                <textarea 
                  className="input-studio"
                  style={{ height: '80px', fontStyle: 'italic' }}
                  value={model.benefit || ''}
                  onChange={(e) => setModel({...model, benefit: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Insights Section */}
          <div className="mt-8">
            <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Analysis Insights
            </h3>
            <div className="flex-col gap-4">
              {gaps.map((gap, i) => (
                <div key={i} className="glass-panel" style={{ padding: '1rem', borderLeft: `4px solid ${gap.severity === 'high' ? '#ef4444' : '#f59e0b'}` }}>
                  <p style={{ fontSize: '0.875rem' }}>{gap.message}</p>
                </div>
              ))}
              {questions.map((q, i) => (
                <div key={i} className="glass-panel" style={{ padding: '1rem', borderLeft: '4px solid var(--primary)' }}>
                  <p style={{ fontSize: '0.875rem', color: 'var(--accent)' }}>{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
