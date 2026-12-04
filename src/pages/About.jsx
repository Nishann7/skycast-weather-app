function About() {
  return (
    <main className="page-container">
      <section className="info-card">
        <p className="eyebrow">ABOUT THE PROJECT</p>
        <h1>About SkyCast</h1>
        <p>
          SkyCast is a weather application built with React.
          It helps users check current weather information for
          different cities around the world.
        </p>
        <h2>Technologies Used</h2>
        <ul>
          <li>React and Vite</li>
          <li>JavaScript</li>
          <li>React Router</li>
          <li>OpenWeatherMap API</li>
          <li>CSS</li>
          <li>Browser LocalStorage</li>
        </ul>
      </section>
    </main>
  );
}

export default About;
