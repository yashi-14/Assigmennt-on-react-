import React from 'react';
import Header from './compoents/Header.jsx';
import FeedbackForm from './compoents/FeedbackForm.jsx';
import Card from './compoents/Card.jsx';

function App() {
  return (
    <div style={{ maxWidth: '600px', margin: 'auto', padding: '20px' }}>
      {/* Header */}
      <Header />

      {/* Feedback Form */}
      <FeedbackForm />

      {/* Testing Card Component with Sample Data */}
      <h2 style={{ marginTop: '30px' }}>Sample Feedback Cards</h2>

      <Card
        name="Aarav Sharma"
        course="React Basics"
        feedback="The course was really helpful and easy to understand!"
      />

      <Card
        name="Priya Verma"
        course="JavaScript Advanced"
        feedback="Loved the practical examples. Thanks for the guidance!"
      />

      <Card
        name="Riya Kapoor"
        course="Web Development"
        feedback="Very interactive and well-structured sessions."
      />
    </div>
  );
}

export default App;

