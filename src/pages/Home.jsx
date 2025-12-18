import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setGreeting("Good morning!");
    } else if (hour >= 12 && hour < 17) {
      setGreeting("Good afternoon!");
    } else {
      setGreeting("Good evening!");
    }
  }, []);

  return (
    <div className="home-container">
      <div className="home-text">
        <div className="home-greeting">
          {greeting} <span className="home-name">I'm Antonette Palomares</span>
        </div>

        <div className="home-subheading">
          Welcome to my portfolio. I’m an IT student exploring cybersecurity and web development, turning each project and experiment into an opportunity to learn, grow, and fuel my passion for technology.
        </div>

        <Link to="/about" className="home-button">
          Learn more about me →
        </Link>
      </div>

      <img
        src="/anette.png"
        alt="Decorative"
        className="home-lower-right-img"
      />
    </div>
  );
}
