import React from "react";
import { Container, Card } from "react-bootstrap";
import { FaLaptopCode, FaDraftingCompass, FaFlask, FaSchool } from "react-icons/fa";
import './Education.css';

export default function Education() {
  const educationTimeline = [
    {
      year: "2024 - Present",
      course: "BS Information Technology",
      school: "Naga College Foundation, Inc.",
      association: "Chief Communications Officer - Cyberdevs",
      icon: <FaLaptopCode />,
      color: "#FFD700",
      achievements: ["Hack4Gov Season 4 – 2nd Runner Up"]
    },
    {
      year: "2023",
      course: "BS Information Technology",
      school: "Ateneo de Naga University",
      icon: <FaLaptopCode />,
      color: "#81D4FA"
    },
    {
      year: "2022-2023",
      course: "BS Architecture",
      school: "Bicol State College of Applied Sciences & Technology",
      icon: <FaDraftingCompass />,
      color: "#AED581"
    },
    {
      year: "2019-2021",
      course: "Science, Technology, Engineering, & Mathematics",
      school: "Naga City Science High School",
      icon: <FaFlask />,
      color: "#FF8A80"
    },
    {
      year: "2015-2019",
      course: "Junior Business High School",
      school: "Arborvitae Plains Montessori Inc.",
      icon: <FaSchool />,
      color: "#FFD54F",
      achievements: ["Excellence in IT", "Excellence in Business Research & Writing", "Outstanding in Logical/Mathematical Intelligence"]
    }
  ];

  const projects = [
    "Walking Robot (Robotics, 2019)",
    "Portfolio Website",
    "Lilith: A Socially-Aware Smart Home Assistant",
    "Personalized Heatwave Health Alert System for Naga City",
    "CampusLink: Centralizing College Announcements: A Student-Centered Platform for Naga College Foundation"
  ];

  return (
    <div className="education-page">
      <Container className="education-container">
        <h2 className="education-header mb-5">My Educational Journey</h2>

        <div className="education-flex">
          <div className="timeline-column">
            {educationTimeline.map((edu, idx) => (
              <Card className="timeline-card mb-4" key={idx}>
                <div className="timeline-card-content">
                  <div className="timeline-dot" style={{ backgroundColor: edu.color }}>
                    {edu.icon}
                  </div>
                  <div className="timeline-content-left">
                    <span className="timeline-year">{edu.year}</span>
                    <h4 className="timeline-course">{edu.course}</h4>
                    <p className="timeline-school">{edu.school}</p>
                    {edu.association && <p className="timeline-association">{edu.association}</p>}
                    {edu.achievements && edu.achievements.length > 0 && (
                      <ul className="timeline-achievements">
                        {edu.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="projects-column">
            <Card className="project-card">
              <Card.Body>
                <h3 className="project-header">Projects</h3>
                <ul className="project-list">
                  {projects.map((proj, idx) => (
                    <li key={idx}>{proj}</li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
