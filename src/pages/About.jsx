import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./About.css";

export default function About() {
  const aboutSections = [
    {
      title: "My Career Aspirations",
      content:
        "I am aspiring to build a career in cybersecurity or web development. I love solving puzzles and tackling challenges, which naturally drew me to technology. Exploring how systems work and finding solutions that are both clever and practical excites me every day.",
      icon: "💻",
    },
    {
      title: "How I Got Here",
      content:
        "My career path has been quite the adventure! I once dreamed of becoming a chef, then a veterinary doctor, and even pursued a year of architecture before discovering my true passion for technology. Learning programming, exploring networks, and experimenting with projects helped me realize that this is where I can combine creativity, logic, and strategy into a meaningful career.",
      icon: "🛤️",
    },
    {
      title: "Brewing Passion, Coding Passion",
      content:
        "I have experience working as a barista, where I discovered a love for precision and creativity in every cup of coffee. Calibrating flavors, mastering techniques, and staying organized taught me patience and attention to detail—skills that align perfectly with my passion for technology.",
      icon: "☕",
    },
  ];

  const certifications = [
    {
      title: "Hack4Gov Season 4",
      content:
        "In December 2025, our team H4CKD0GZ achieved 2nd Runner-Up, and I earned an individual score of 140—an important milestone in my journey with tech challenges.",
      icon: "🏆",
    },
    {
      title: "BYTE 2025",
      content:
        "I joined the Bicol Youth Technology Expo and participated in an AWS Workshop, where I developed Python serverless applications using AWS Lambda and DynamoDB.",
      icon: "🎓",
    },
  ];

  const technicalSkills = [
    {
      category: "Programming Languages",
      skills: ["C++", "Python", "C (familiar)", "JavaScript (familiar)"]
    },
    {
      category: "Web Development",
      skills: ["HTML", "CSS", "React", "Bootstrap"]
    },
    {
      category: "Databases",
      skills: ["MySQL (basic)"]
    },
    {
      category: "Cloud & Tools",
      skills: ["AWS (basic)", "Serverless (basic)", "Postman", "VSCode"]
    },
    {
      category: "Operating Systems",
      skills: ["Linux (Kali, Manjaro, Pop!_OS)", "Windows"]
    },
    {
      category: "Design & Documentation",
      skills: ["Figma", "Photoshop", "Canva", "Technical & Project Documentation"]
    }
  ];

  const softSkills = [
    {
      group: "Problem Solving & Learning",
      skills: [
        "Problem-Solving & Analytical Thinking",
        "Adaptability & Continuous Learning",
        "Curiosity & Persistence"
      ]
    },
    {
      group: "Attention & Creativity",
      skills: [
        "Attention to Detail",
        "Creativity & Innovation"
      ]
    },
    {
      group: "Collaboration & Communication",
      skills: [
        "I enjoy working with others, sharing ideas, and solving problems together."
      ]
    }
  ];

  return (
    <div className="about-page">
      <Container className="about-container">
        <h2 className="about-header">About Me</h2>

        <p className="about-intro">
          I’m an Information Technology student with a strong interest in
          cybersecurity and web development. I enjoy building thoughtful digital
          experiences, solving problems, and continuously learning through
          hands-on projects, competitions, and creative exploration.
        </p>

        <div className="about-divider" />

        <Row>
          {aboutSections.map((section, idx) => (
            <Col md={4} key={idx} className="mb-4">
              <Card className="about-card">
                <Card.Body>
                  <div className="card-icon">{section.icon}</div>
                  <Card.Title>{section.title}</Card.Title>
                  <Card.Text>{section.content}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <h3 className="skills-header">Technical Skills</h3>
        <Row className="mb-4 justify-content-center">
          {technicalSkills.map((group, idx) => {
            const rotate = Math.floor(Math.random() * 6) - 3; 
            return (
              <Col xs={12} sm={6} md={4} lg={3} key={idx} className="mb-3 d-flex justify-content-center">
                <Card className="skill-card postit tech" style={{ transform: `rotate(${rotate}deg)` }}>
                  <Card.Body>
                    <Card.Text className="skill-name">{group.category}</Card.Text>
                    <ul className="skill-list">
                      {group.skills.map((skill, sidx) => (
                        <li key={sidx}>{skill}</li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>

        <h3 className="skills-header">Soft Skills</h3>
        <Row className="mb-4 justify-content-center">
          {softSkills.map((group, idx) => {
            const rotate = Math.floor(Math.random() * 6) - 3;
            return (
              <Col xs={12} sm={6} md={4} key={idx} className="mb-3 d-flex justify-content-center">
                <Card className="skill-card postit soft" style={{ transform: `rotate(${rotate}deg)` }}>
                  <Card.Body>
                    <Card.Text className="skill-name">{group.group}</Card.Text>
                    <ul className="skill-list">
                      {group.skills.map((skill, sidx) => (
                        <li key={sidx}>{skill}</li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>

        <h3 className="cert-header">Certifications & Achievements</h3>
        <Row>
          {certifications.map((cert, idx) => (
            <Col md={6} key={idx} className="mb-4">
              <Card className="about-card">
                <Card.Body>
                  <div className="card-icon">{cert.icon}</div>
                  <Card.Title>{cert.title}</Card.Title>
                  <Card.Text>{cert.content}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
