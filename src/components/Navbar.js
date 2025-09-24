import React from "react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router-dom";

export default function Navbar(props) {
  const location = useLocation();
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg border-bottom border-body"
        style={ {
          backgroundColor: props.mode === "light" ? "black" : "#057a2a",
          color: props.mode === "light" ? "white" : "black",
        } }
      >
        <div className="container-fluid">
          <Link
            className={ `navbar-brand ${location.pathname === "/" ? "active" : ""}` }
            to="/"
            style={ {
              color: props.mode === "light" ? "white" : "black",
            } }
          >
            { props.title }
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div
              className="navbar-nav"
              style={ {
                color: props.mode === "light" ? "white" : "white",
              } }
            >
              <Link
                className={ `nav-link ${location.pathname === "/" ? "active" : ""}` }
                aria-current="page"
                to="/"
                style={ {
                  color: props.mode === "light" ? "white" : "black",
                } }
              >
                { props.home }
              </Link>
              <Link
                className={ `nav-link" ${location.pathname === "/about" ? "active" : ""}` }
                to="/about"
                style={ {
                  color: props.mode === "light" ? "white" : "black",
                } }
              >
                { props.about }
              </Link>
              <Link
                className={ `nav-link ${location.pathname === "#" ? "active" : ""}` }
                to="#"
                style={ {
                  color: props.mode === "light" ? "white" : "black",
                } }
              >
                { props.services }
              </Link>
              <Link
                to="#"
                className={ `nav-link ${location.pathname === "#" ? "active" : ""}` }
                style={ {
                  color: props.mode === "light" ? "white" : "black",
                } }
              >
                { props.pricing }
              </Link>
              <Link
                to="#"
                className={ `nav-link ${location.pathname === "#" ? "active" : ""}` }
                style={ {
                  color: props.mode === "light" ? "white" : "black",
                } }
              >
                { props.contact }
              </Link>
            </div>
            <div
              className="ms-auto form-check form-switch"
              style={ {
                color: props.mode === "light" ? "white" : "black",
              } }
            >
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="switchCheckChecked"
                style={ {
                  backgroundColor:
                    props.mode === "light" ? "#0d6efd" : "rgb(4 100 34)",
                  borderColor:
                    props.mode === "light" ? "#0d6efd" : "rgb(4 100 34)",
                } }
                onClick={ props.toggleMode }
              />
              <label className="form-check-label" htmlFor="switchCheckChecked">
                { props.modeText }
              </label>
            </div>
          </div>
        </div>
      </nav >
    </div >
  );
}

Navbar.prototype = {
  title: PropTypes.string.isRequired,
  home: PropTypes.string.isRequired,
  about: PropTypes.string.isRequired,
  services: PropTypes.string.isRequired,
  pricing: PropTypes.string.isRequired,
  contact: PropTypes.string.isRequired,
};
