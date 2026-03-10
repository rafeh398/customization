import React, { useState } from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Editor from './components/Editor';
import Preview from './components/Preview';
import './App.css';

const initialSections = [
  { id: '1', type: 'header', settings: { text: 'My Mini Shopify', color: '#fff345' } },
  { id: '2', type: 'hero', settings: { title: 'Flash Sale: 50% Off', btnText: 'Shop Now' } },
  { id: '3', type: 'products', settings: { count: 3 } }
];

function App() {
  const [sections, setSections] = useState(initialSections);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      setSections((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const updateSection = (id, newSettings) => {
    setSections(prev => prev.map(sec => 
      sec.id === id ? { ...sec, settings: { ...sec.settings, ...newSettings } } : sec
    ));
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <div style={{ width: '350px', borderRight: '1px solid #ddd', background: '#f6f6f7' }}>
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
            <Editor sections={sections} updateSection={updateSection} />
          </SortableContext>
        </DndContext>
      </div>
      
      <div style={{ flex: 1, background: '#ebebeb', padding: '20px', overflowY: 'auto' }}>
        <Preview sections={sections} />
      </div>
    </div>
  );
}

export default App;