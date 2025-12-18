import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { FaSmile, FaHeart } from "react-icons/fa";
import "./NavigationBar.css";

export default function NavigationBar() {
  return (
    <Navbar expand="lg" className="navbar-custom" fixed="top">
      <Container>
        {/* Brand with clickable icons */}
        <Navbar.Brand href="/" className="navbar-brand-custom">
          .anette
          <span
            onClick={() => window.open("https://youtu.be/HT41M013X3A", "_blank")}
            className="brand-icon"
          >
            <FaSmile />
          </span>
          <span
            onClick={() => window.open("https://youtu.be/owHX0Hf5mEU", "_blank")}
            className="brand-icon"
          >
            <FaHeart />
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto nav-links">
            <NavLink to="/" end className="nav-item">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-item">
              About
            </NavLink>
            <NavLink to="/education" className="nav-item">
              Education
            </NavLink>
            <NavLink to="/hobbies" className="nav-item">
              Hobbies
            </NavLink>
            <NavLink to="/contact" className="nav-item">
              Contact
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
