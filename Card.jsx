 import React from 'react';

function Card({ name, course, feedback }) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        margin: '16px 0',
        backgroundColor: '#f9f9f9',
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      }}
    >
      <h3 style={{ marginBottom: '8px' }}>{name}</h3>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Feedback:</strong> {feedback}</p>
    </div>
  );
}

export default Card;
