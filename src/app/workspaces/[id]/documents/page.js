'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import PipelineStepper from '@/components/PipelineStepper';
import DocumentEditor from '@/components/DocumentEditor';

export default function DocumentsPage() {
  const { id } = useParams();
  const [docContent, setDocContent] = useState('');

  const mockModel = {
    actor: 'Customer',
    goal: 'view my order history',
    benefit: 'track my purchases'
  };

  useEffect(() => {
    const markdown = `# Story Breakdown: ${mockModel.goal}

## 1. Overview
- **Primary Actor:** ${mockModel.actor}
- **Objective:** ${mockModel.goal}
- **Value Proposition:** ${mockModel.benefit}

## 2. Detailed Requirements
- The system shall display a chronological list of past orders.
- Each order entry should show the date, total amount, and status.
- Users can click on an order to see line-item details.

## 3. Acceptance Criteria
### Scenario: Viewing order list
- **Given** I am a logged-in ${mockModel.actor}
- **When** I navigate to the "Order History" page
- **Then** I should see a list of all my orders from the last 12 months
- **And** the list should be sorted by date descending.
`;
    setDocContent(markdown);
  }, []);

  return (
    <div className="content-wrapper animate-slide-up" style={{ height: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column' }}>
      <div className="mb-8">
        <PipelineStepper currentPhase="delivery" onPhaseChange={() => {}} />
      </div>

      <div className="flex-grow glass-panel" style={{ overflow: 'hidden' }}>
        <DocumentEditor 
          title="Generated Delivery Package"
          content={docContent}
          onUpdate={setDocContent}
        />
      </div>
    </div>
  );
}
