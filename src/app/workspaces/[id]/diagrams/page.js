'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import PipelineStepper from '@/components/PipelineStepper';
import MermaidDiagram from '@/components/MermaidDiagram';

export default function DiagramsPage() {
  const { id } = useParams();
  const [chartCode, setChartCode] = useState('');

  const mockModel = {
    actor: 'Customer',
    goal: 'view my order history',
    benefit: 'track my purchases'
  };

  useEffect(() => {
    const code = `graph TD
    A[Start: ${mockModel.actor}] --> B{Navigate to Dashboard}
    B --> C[Click Order History]
    C --> D[Fetch Orders from Database]
    D --> E{Orders Found?}
    E -- Yes --> F[Display Order List]
    E -- No --> G[Show Empty State]
    F --> H[Select Specific Order]
    H --> I[Show Order Details]
    I --> J[End: ${mockModel.benefit}]
    G --> J
`;
    setChartCode(code);
  }, []);

  return (
    <div className="content-wrapper animate-slide-up" style={{ height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      <div className="mb-8">
        <PipelineStepper currentPhase="shaping" onPhaseChange={() => {}} />
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '1fr 2fr', flexGrow: 1, overflow: 'hidden' }}>
        <div className="flex-col gap-4 overflow-hidden">
          <h2 className="heading-lg" style={{ fontSize: '1rem' }}>Mermaid Code</h2>
          <div className="glass-panel flex-grow overflow-hidden">
            <textarea
              className="input-studio w-full h-full"
              style={{ border: 'none', background: 'transparent', fontFamily: 'monospace', fontSize: '0.75rem' }}
              value={chartCode}
              onChange={(e) => setChartCode(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-col gap-4 overflow-hidden">
          <div className="flex-row" style={{ justifyContent: 'space-between' }}>
            <h2 className="heading-lg" style={{ fontSize: '1rem' }}>User Flow Preview</h2>
            <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Export PNG</button>
          </div>
          <div className="glass-panel flex-grow overflow-hidden flex items-center justify-center">
            <MermaidDiagram chart={chartCode} />
          </div>
        </div>
      </div>
    </div>
  );
}
