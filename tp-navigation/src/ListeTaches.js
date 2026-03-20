function ListeTaches() {
  const taches = [
    { id: 1, titre: "Apprendre React" },
    { id: 2, titre: "Créer une application" },
    { id: 3, titre: "Tester le code" }
  ];

  return (
    <ul style={{
      listStyleType: 'none',
      padding: 0,
      margin: '20px'
    }}>
      {taches.map((tache) => (
        <li key={tache.id} style={{
          padding: '10px',
          margin: '5px 0',
          backgroundColor: '#f0f0f0',
          borderRadius: '5px',
          border: '1px solid #ddd'
        }}>
          {tache.titre}
        </li>
      ))}
    </ul>
  );
}

export default ListeTaches;