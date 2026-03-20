function Logo() {
  return (
    <div style={{ margin: '20px', textAlign: 'center' }}>
      <img 
src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
        alt="Logo" 
        style={{ 
          width: '150px', 
          height: 'auto',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
        }} 
      />
      <p style={{ marginTop: '10px', color: '#666' }}>Logo React</p>
    </div>
  );
}

export default Logo;