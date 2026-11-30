// import { useState } from 'react'
// import './App.css'

import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return(
    <div>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;