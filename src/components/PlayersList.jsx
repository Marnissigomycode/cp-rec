import React from 'react';
import Player from './Player.jsx';
import players from '../players.jsx';

function PlayersList() {
  return (
    <div className="row">
      {players.map((p) => (
        <div className="col-sm-6 col-md-4 col-lg-3 d-flex" key={p.jerseyNumber + p.name}>
          <Player {...p} />
        </div>
      ))}
    </div>
  );
}

export default PlayersList;
