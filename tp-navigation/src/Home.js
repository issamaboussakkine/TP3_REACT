import ListeTaches from './ListeTaches';
import Logo from './Logo';
import AudioPlayer from './AudioPlayer';

function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Page d'accueil</h2>
      <p>Bienvenue sur notre application de démonstration !</p>
      
      <Logo />
      <AudioPlayer />
      
      <h3>Liste des tâches :</h3>
      <ListeTaches />
    </div>
  );
}

export default Home;