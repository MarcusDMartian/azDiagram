'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';

export default function WorkspaceLayout({ children }) {
  const { id } = useParams();
  const pathname = usePathname();

  const navItems = [
    { id: 'analysis', label: 'Analysis', icon: '🔍', href: `/workspaces/${id}/analysis` },
    { id: 'documents', label: 'Documents', icon: '📝', href: `/workspaces/${id}/documents` },
    { id: 'diagrams', label: 'Diagrams', icon: '📊', href: `/workspaces/${id}/diagrams` },
    { id: 'export', label: 'Export', icon: '🚀', href: `/workspaces/${id}/export` },
  ];

  return (
    <div className="studio-container">
      {/* Sidebar */}
      <aside className="studio-sidebar">
        <div className="mb-8">
          <Link href="/" className="heading-lg text-indigo" style={{ textDecoration: 'none' }}>azDiagram</Link>
          <p className="text-muted" style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Workspace ID: {id}</p>
        </div>

        <nav className="flex-col">
          {navItems.map((item) => {
            const isActive = pathname.includes(item.id);
            return (
              <Link 
                key={item.id} 
                href={item.href}
                className={`nav-item ${isActive ? 'active' : ''}`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
          <Link href="/" className="nav-item">
            <span>←</span> Back to Dashboard
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="studio-main">
        <header className="studio-header">
          <div className="flex-row gap-4">
            <span className="text-muted">Initiative:</span>
            <span className="font-semibold">Checkout Flow Optimization</span>
          </div>
          <div className="flex-row gap-4">
            <span className="text-muted" style={{ fontSize: '0.875rem' }}>Status: In Analysis</span>
            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Share</button>
          </div>
        </header>
        
        <div className="flex-grow overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
