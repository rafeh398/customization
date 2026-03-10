import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import SortableItem from './SortableItem';

export default function Editor({ sections, updateSection }) {
  const handleSave = async () => {
    const response = await fetch('http://localhost:5000/api/save-theme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sections }),
    });
    if (response.ok) alert("Theme Saved to Server!");
  };

  return (
    <div style={{ padding: '20px', background: '#f6f6f7', height: '100%' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Sections</h2>
      
      <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
        {sections.map((section) => (
          <SortableItem 
            key={section.id} 
            id={section.id} 
            section={section} 
            onUpdate={updateSection} 
          />
        ))}
      </SortableContext>

      <button 
        onClick={handleSave}
        style={{ width: '100%', padding: '12px', background: '#008060', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '20px' }}
      >
        Save Theme
      </button>
    </div>
  );
}