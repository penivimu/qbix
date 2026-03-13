import './App.css'; // Asegúrate de que el nombre y la ruta del archivo sean correctos
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
import Home from './Pages/Home';
import CreateGame from './Pages/CreateGame';
import JoinGame from './Pages/JoinGame';      // Crear este archivo más tarde
import Game from './Pages/Game';
import Club from './Pages/Club';
import Play from './Pages/Play';
import ClubSearch from './Pages/ClubSearch';
import ClubWar from './Pages/ClubWar';
import ClubStats from './Pages/ClubStats';
import ClubProfile from './Pages/ClubProfile';
import Profile from './Pages/Profile';
import Friends from './Pages/Friends';
import Shop from './Pages/Shop';
import Exchange from './Pages/Exchange';
import Customize from './Pages/Customize';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/crear-partida" element={<CreateGame />} />
        <Route path="/unirse-partida" element={<JoinGame />} />
        <Route path="/partida" element={<Game />} />
        <Route path="/club" element={<Club />} />
        <Route path="/club/search" element={<ClubSearch />} />
        <Route path="/club/war" element={<ClubWar />} />
        <Route path="/club/stats" element={<ClubStats />} />
        <Route path="/club/profile" element={<ClubProfile />} />
        <Route path="/play" element={<Play />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/friends" element={<Friends />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/exchange" element={<Exchange />} />
        <Route path="/customize" element={<Customize />} />
      </Routes>
    </Router>
  );
}

export default App;
