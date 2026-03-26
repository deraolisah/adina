import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages 
import Home from "./pages/Home";
import Rooms from './pages/Rooms';
import RoomDetails from "./pages/RoomDetails";
import Restaurant from "./pages/Restaurant";
import Spa from '../../frontend/src/pages/Spa';
import Bar from '../../frontend/src/pages/Bar';
import Contact from './pages/Contact';


const App = () => {
  return (
    <div className='font-secondary'>
      <Header />
      <main className="min-h-sreen">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/rooms' element={<Rooms />} />
          <Route path="room/:id" element={<RoomDetails />}  />
          <Route path='/restaurant' element={<Restaurant />} />
          <Route path='/spa' element={<Spa />} />
          <Route path='/bar' element={<Bar />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};


export default App;