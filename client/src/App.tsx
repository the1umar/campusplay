import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [apiStatus, setApiStatus] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/api/health')
      .then(res => res.json())
      .then(data => setApiStatus(data.message))
      .catch(err => setApiStatus('Error connecting to API'));
  }, []);

  return (
    <div className="App">
      <h1>CampusPlay</h1>
      <p>API Status: {apiStatus}</p>
    </div>
  );
}

export default App;