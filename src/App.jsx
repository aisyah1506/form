import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import RegistrationForm from "./components/RegistrationForm";
import "./App.css";

const App = () => {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Welcome to the Registration Page</h1>
      <RegistrationForm />
    </div>
  );
};

export default App;
