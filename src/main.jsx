import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import logo from "./assets/logo.jpeg";
import "./index.css";

const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.type = "image/jpeg";
favicon.href = logo;
document.head.appendChild(favicon);
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
