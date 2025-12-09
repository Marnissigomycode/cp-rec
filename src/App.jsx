import React from 'react';
import PlayersList from './components/PlayersList.jsx';

function App() {
  return (
    <div className="App">
      <div className="container py-4">
        <h1 className="mb-4">FIFA Player Cards</h1>
        <PlayersList />
      </div>
    </div>
  );
}

export default App;
