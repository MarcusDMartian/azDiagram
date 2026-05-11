'use client';

const PHASES = [
  { id: 'discovery', label: 'Discovery', description: 'Clarify' },
  { id: 'shaping', label: 'Shaping', description: 'Define Logic' },
  { id: 'delivery', label: 'Delivery', description: 'Package' }
];

export default function PipelineStepper({ currentPhase, onPhaseChange }) {
  return (
    <div className="flex-row w-full" style={{ justifyContent: 'center', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '50%', left: '10%', right: '10%', height: '2px', background: 'var(--border-light)', transform: 'translateY(-50%)', zIndex: 0 }} />
      
      <div className="flex-row w-full" style={{ justifyContent: 'space-between', maxWidth: '600px', position: 'relative', zIndex: 1 }}>
        {PHASES.map((phase, index) => {
          const isActive = phase.id === currentPhase;
          const isPast = PHASES.findIndex(p => p.id === currentPhase) > index;
          
          return (
            <div 
              key={phase.id} 
              className="flex-col" 
              style={{ alignItems: 'center', cursor: 'pointer' }}
              onClick={() => onPhaseChange(phase.id)}
            >
              <div style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: isActive ? 'var(--primary)' : (isPast ? 'var(--accent)' : 'var(--bg-dark)'),
                border: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#fff',
                transition: 'all 0.3s ease',
                boxShadow: isActive ? '0 0 15px var(--primary-glow)' : 'none'
              }}>
                {isPast ? '✓' : index + 1}
              </div>
              <div style={{ marginTop: '0.5rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: isActive ? 'var(--primary)' : 'var(--text-muted)' }}>{phase.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
