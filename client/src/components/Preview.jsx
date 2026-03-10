export default function Preview({ sections }) {
  return (
    <div style={{ 
      maxWidth: '1000px', 
      margin: '0 auto', 
      background: '#fff', 
      minHeight: '100vh', 
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      borderRadius: '8px',
      overflow: 'hidden'
    }}>
      {sections.map((section) => {
        switch (section.type) {
          case 'header':
            return (
            <header 
      key={section.id} 
      style={{ 
        padding: '20px', 
        borderBottom: '1px solid #eee', 
        textAlign: 'center',
        // --- ADD THE LINE BELOW ---
        backgroundColor: section.settings.color || '#ffffff' 
      }}
    >
      <h1 style={{ margin: 0 }}>{section.settings.text}</h1>
    </header>
            );
          case 'hero':
            return (
              <section key={section.id} style={{ padding: '100px 40px', background: '#f9f9f9', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2.5rem' }}>{section.settings.title}</h2>
                <button style={{ padding: '10px 20px', background: '#000', color: '#fff' }}>
                  {section.settings.btnText}
                </button>
              </section>
            );
          case 'products':
            return (
              <section key={section.id} style={{ padding: '40px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{ border: '1px solid #eee', padding: '10px', textAlign: 'center' }}>
                    <div style={{ height: '150px', background: '#eee', marginBottom: '10px' }}></div>
                    <p>Product {i}</p>
                    <strong>$19.99</strong>
                  </div>
                ))}
              </section>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}