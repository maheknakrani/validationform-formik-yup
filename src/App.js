import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Loginn from './pages/Loginn';
import Register from './pages/Register';

function App(props) {
  return (
    <div>
       <Routes>
        {/* <Route path="/" element={<Login/>} /> */}
        <Route path="/" element={<Loginn/>} />
        <Route path="/register" element={<Register/>} />
      </Routes>
    </div>
  );
}

export default App;