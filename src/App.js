import React, { useState } from "react";
import "./App.css";
import About from "./components/About";
import Navbar from "./components/Navbar";
import TextAreaForm from "./components/TextAreaForm";
import Alert from "./components/Alert";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

export default function App() {
  const [mode, setMode] = useState("light");
  const [modeText, setModeText] = useState("Enable Dark Mode");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };
  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "rgb(4 100 34)";
      setModeText("Enable Light Mode");
      showAlert("Dark Mode is Enable", "success");
    } else {
      setMode("light");
      setModeText("Enable Dark Mode");
      document.body.style.backgroundColor = "white";
      showAlert("Light Mode is Enable", "success");
    }
  };

  return (
    <Router>
      <>
        <Navbar
          title="Learning Logo"
          home="Home"
          about="About us"
          services="Services"
          pricing="Pricing"
          contact="Contact"
          mode={mode}
          toggleMode={toggleMode}
          modeText={modeText}
        />
        <Alert alert={alert} />
        <Switch>
          <Route exact path="/about">
            <About mode={mode} />
          </Route>
          <Route exact path="/">
            <TextAreaForm
              uppercase="Uppercase"
              lowerCase="LowerCase"
              heading="Enter the text to analyze below"
              clipboard="Copy text"
              mode={mode}
              showAlert={showAlert}
            />
          </Route>
        </Switch>
      </>
    </Router>
  );
}
