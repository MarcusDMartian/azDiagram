'use client';

import Link from 'next/link';

export default function Home() {
  const workspaces = [
    {
      id: '1',
      title: 'Checkout Flow Optimization',
      description: 'Streamlining the multi-step checkout process for mobile users.',
      status: 'In Analysis',
      lastUpdated: '2h ago'
    },
    {
      id: '2',
      title: 'Merchant Portal Redesign',
      description: 'New dashboard for merchants to manage bulk inventory uploads.',
      status: 'In Shaping',
      lastUpdated: '1d ago'
    },
    {
      id: '3',
      title: 'Real-time Sync API',
      description: 'System documentation for inventory synchronization across warehouses.',
      status: 'Delivery Ready',
      lastUpdated: '3d ago'
    }
  ];

  return (
    <div className="studio-main" style={{ minHeight: '100vh', padding: '4rem 2rem' }}>
      <div className="content-wrapper animate-slide-up">
        <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h1 className="heading-xl text-indigo">azDiagram</h1>
          <p className="text-muted" style={{ fontSize: '1.25rem' }}>Welcome back. Continue your requirement orchestration.</p>
        </header>

        <div className="flex-row" style={{ justifyContent: 'space-between', marginBottom: '2rem' }}>
          <h2 className="heading-lg">Workspaces</h2>
          <button className="btn-primary">+ Create Workspace</button>
        </div>

        <div className="grid-3">
          {workspaces.map((ws) => (
            <div key={ws.id} className="glass-panel flex-col gap-4" style={{ padding: '2rem' }}>
              <div className="flex-row" style={{ justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase' }}>{ws.status}</span>
                <span className="text-muted" style={{ fontSize: '0.75rem' }}>{ws.lastUpdated}</span>
              </div>
              <h3 className="heading-lg" style={{ fontSize: '1.25rem' }}>{ws.title}</h3>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>{ws.description}</p>
              <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
                <Link href={`/workspaces/${ws.id}/analysis`} className="btn-secondary" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
                  Open Workspace
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
