import { useState } from 'react';

function AuthStatus() {
  const [estConnecte, setEstConnecte] = useState(false);

  const basculerConnexion = () => {
    setEstConnecte(!estConnecte);
  };

  return (
    <div style={{
      border: '2px solid #4CAF50',
      borderRadius: '8px',
      padding: '15px',
      margin: '20px',
      textAlign: 'center',
      backgroundColor: '#f9f9f9'
    }}>
      <h3 style={{ color: '#333' }}>
        Statut : {estConnecte ? 'Connecté' : 'Déconnecté'}
      </h3>
      <button 
        onClick={basculerConnexion}
        style={{
          padding: '10px 25px',
          fontSize: '1em',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        {estConnecte ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  );
}

export default AuthStatus;