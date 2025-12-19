import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="crab-icon">🦀</span>
            Welcome to the Krusty Krab!
            <span className="crab-icon">🦀</span>
          </h1>
          <p className="hero-subtitle">
            The finest dining establishment in Bikini Bottom!
          </p>
          <div className="hero-buttons">
            <a href="#about" className="btn-primary">Learn More</a>
            <a href="/menu" className="btn-secondary">View Menu</a>
          </div>
        </div>
        <div className="hero-decoration">
          <div className="bubble bubble-1"></div>
          <div className="bubble bubble-2"></div>
          <div className="bubble bubble-3"></div>
        </div>
      </div>

      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About the Krusty Krab</h2>
          <div className="about-content">
            <div className="about-card">
              <div className="card-icon">🍔</div>
              <h3>Famous Krabby Patties</h3>
              <p>Our secret formula has been delighting customers for years! Made with the freshest ingredients from the ocean floor.</p>
            </div>
            <div className="about-card">
              <div className="card-icon">👨‍🍳</div>
              <h3>Expert Chefs</h3>
              <p>Our talented team, led by the legendary SpongeBob SquarePants, ensures every meal is perfect!</p>
            </div>
            <div className="about-card">
              <div className="card-icon">⭐</div>
              <h3>5-Star Service</h3>
              <p>Experience the best customer service in all of Bikini Bottom. We treat every customer like family!</p>
            </div>
          </div>
        </div>
      </section>

      <section className="fun-facts">
        <div className="container">
          <h2 className="section-title">Fun Facts</h2>
          <div className="facts-grid">
            <div className="fact-item">
              <span className="fact-number">1000+</span>
              <span className="fact-label">Happy Customers</span>
            </div>
            <div className="fact-item">
              <span className="fact-number">50+</span>
              <span className="fact-label">Menu Items</span>
            </div>
            <div className="fact-item">
              <span className="fact-number">24/7</span>
              <span className="fact-label">Always Open</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

