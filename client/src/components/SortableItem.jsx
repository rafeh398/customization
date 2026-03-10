import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Settings } from 'lucide-react';

export default function SortableItem({ id, section, onUpdate }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: '15px',
    margin: '10px 0',
    background: '#fff',
    border: '1px solid #ddd',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  };

  return (
    <div ref={setNodeRef} style={style}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div {...attributes} {...listeners} style={{ cursor: 'grab' }}>
          <GripVertical size={18} color="#999" />
        </div>
        <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{section.type}</span>
        <Settings size={16} color="#666" />
      </div>

      {/* Basic Inline Editor Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <label style={{ fontSize: '12px', color: '#666' }}>Content Text</label>
        <input 
          type="text" 
          value={section.settings.text || section.settings.title || ''} 
          onChange={(e) => onUpdate(id, { ...section.settings, text: e.target.value, title: e.target.value })}
          style={{ width: '100%', padding: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>
    </div>
  );
}