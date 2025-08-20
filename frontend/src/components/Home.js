import React from 'react';

function Home() {
  const tips = [
    {
      title: 'Stay Hydrated',
      content: 'Drink at least 8 glasses of water daily to keep your body hydrated and flush out toxins.',
      icon: '💧',
    },
    {
      title: 'Eat Balanced Meals',
      content: 'Include fruits, vegetables, proteins, and whole grains in your diet for better immunity.',
      icon: '🥗',
    },
    {
      title: 'Get Regular Exercise',
      content: 'Aim for 30 minutes of physical activity every day to maintain a healthy heart and body.',
      icon: '🏃‍♂️',
    },
    {
      title: 'Get Enough Sleep',
      content: 'Sleep at least 7-8 hours per night to help your body recover and your mind stay sharp.',
      icon: '😴',
    },
    {
      title: 'Manage Stress',
      content: 'Practice meditation, yoga, or hobbies to reduce mental stress and anxiety.',
      icon: '🧘‍♀️',
    },
    {
      title: 'Regular Check-ups',
      content: 'Visit your doctor regularly for health screenings and early detection of illnesses.',
      icon: '👩‍⚕️',
    },
  ];

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2>Welcome to Salvatore Hospital</h2>
        <p className="text-muted">Your health is our top priority</p>
      </div>

      <div className="row">
        {tips.map((tip, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h1>{tip.icon}</h1>
                <h5 className="card-title">{tip.title}</h5>
                <p className="card-text">{tip.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
