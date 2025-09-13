// src/App.js
import React from 'react';
import Chart from './components/Chart';

function App() {
  return (
    <div style={{ width: '90%', maxWidth: '700px', margin: '50px auto', textAlign: 'center', fontFamily: 'Arial, sans-serif' }}>
      <h1>Mini Dashboard Interaktif</h1>
      <Chart />
    </div>
  );
}

export default App;
