import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import About from './About';
import AuthStatus from './AuthStatus';
import './App.css';

function App() {
  return (
    <div>
      <h1 className="titre">Mon Application React</h1>
      
      <nav className="nav">
        <Link to="/">Accueil</Link>
        <Link to="/about">À propos</Link>
      </nav>

      <AuthStatus />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;