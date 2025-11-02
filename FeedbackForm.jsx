import React, { useState } from 'react';

function FeedbackForm() {
  // useState hooks to store form values
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    // print all input data in console
    console.log('Name:', name);
    console.log('Course:', course);
    console.log('Feedback:', feedback);

    // (optional) clear input fields after submit
    setName('');
    setCourse('');
    setFeedback('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', padding: '20px' }}>
      <label>
        Name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </label>

      <label>
        Course:
        <input
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="Enter your course"
        />
      </label>

      <label>
        Feedback:
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Enter your feedback"
        />
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;
