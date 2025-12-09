import React from 'react';
import Card from 'react-bootstrap/Card';

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  const cardStyle = {
    width: '18rem',
    marginBottom: '1rem',
    boxShadow: '0 4px 10px rgba(0,0,0,0.08)'
  };

  const imgStyle = {
    height: '220px',
    objectFit: 'cover'
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={image} alt={name} style={imgStyle} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team}<br />
          <strong>Nationality:</strong> {nationality}<br />
          <strong>Jersey #:</strong> {jerseyNumber}<br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: 'Unknown Player',
  team: 'Unknown Team',
  nationality: 'Unknown',
  jerseyNumber: 0,
  age: 'N/A',
  image: 'https://via.placeholder.com/400x300?text=No+Image'
};

export default Player;
