// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import "./styles/index.css";
// import { RouterProvider } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
// import { router } from './routes';
import RoomProvider from './context/RoomContext';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <RoomProvider>
        <App />
      </RoomProvider>
    </BrowserRouter>
  </React.StrictMode>
);