'use client';

import { useState } from 'react';
import PipelineStepper from '@/components/PipelineStepper';

export default function ExportPage() {
  const artefacts = [
    { type: 'Document', name: 'Story Breakdown & AC', status: 'Approved', format: 'Markdown' },
    { type: 'Document', name: 'Functional Specification', status: 'Draft', format: 'PDF' },
    { type: 'Diagram', name: 'User Flow (Happy Path)', status: 'Approved', format: 'PNG' },
  ];

  return (
    <div className="content-wrapper animate-slide-up">
      <div className="mb-8">
        <PipelineStepper currentPhase="delivery" onPhaseChange={() => {}} />
      </div>

      <div className="flex-col gap-8">
        <div className="flex-row" style={{ justifyContent: 'space-between' }}>
          <div>
            <h1 className="heading-lg">Final Review</h1>
            <p className="text-muted">Consolidate all artefacts for the delivery package.</p>
          </div>
          <button className="btn-primary">Download Package (.zip)</button>
        </div>

        <div className="glass-panel overflow-hidden">
          <table className="w-full" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--border-light)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Artefact</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>Format</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {artefacts.map((art, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '1rem' }}>
                    <p style={{ fontWeight: 600 }}>{art.name}</p>
                    <span style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>{art.type}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', color: art.status === 'Approved' ? '#4ade80' : '#fbbf24' }}>● {art.status}</span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>{art.format}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
