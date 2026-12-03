import '../css/features.css';

const FEATURES = [
  {
    icon: 'bolt',
    title: 'Instant practice',
    text: 'Pick a quiz and start answering right away. No setup, no waiting.',
  },
  {
    icon: 'fact_check',
    title: 'Instant feedback',
    text: 'See right away which answers you got right and where you went wrong.',
  },
  {
    icon: 'category',
    title: 'Many topics',
    text: 'Choose from a growing library of quizzes across different subjects.',
  },
  {
    icon: 'trending_up',
    title: 'Track your progress',
    text: 'Keep practicing and watch your scores improve over time.',
  },
];

const Features = () => {
  return (
    <section id="features" className="features">
      <div className="features-inner">
        <p className="features-eyebrow">Features</p>
        <h2 className="features-heading">Everything you need for effortless quizzes</h2>
        <p className="features-subheading">
          QuizNova keeps things simple so you can focus on learning.
        </p>

        <div className="features-grid">
          {FEATURES.map(({ icon, title, text }) => (
            <div key={title} className="feature-card">
              <div className="feature-icon">
                <span className="material-symbols-outlined">{icon}</span>
              </div>
              <h3 className="feature-title">{title}</h3>
              <p className="feature-text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
