
// App.jsx
import React, { useState } from "react";
import Data from "./components/Data";
import "./index.css";

function App() {

  const [product, setProduct] = useState([
    {
      id: 1,
      title: "ReactJS",
      description: "React is a JavaScript library for building user interfaces",
      link: "https://reactjs.org",
    },
    {
      id: 2,
      title: "Vite",
      description: "Vite is a fast frontend build tool",
      link: "https://vitejs.dev",
    },
    {
      id: 3,
      title: "GitHub",
      description: "GitHub is a code repository platform",
      link: "https://github.com",
    },
    {
      id: 4,
      title: "Stack Overflow",
      description: "Q&A site for programmers",
      link: "https://stackoverflow.com",
    },
    {
      id: 5,
      title: "MDN Web Docs",
      description: "Documentation for HTML, CSS, JavaScript",
      link: "https://developer.mozilla.org",
    },
    {
      id: 6,
      title: "NPM",
      description: "Node package manager registry",
      link: "https://www.npmjs.com",
    },
    {
      id: 7,
      title: "Tailwind CSS",
      description: "Utility-first CSS framework",
      link: "https://tailwindcss.com",
    },
    {
      id: 8,
      title: "Bootstrap",
      description: "Popular CSS framework for responsive design",
      link: "https://getbootstrap.com",
    },
    {
      id: 9,
      title: "React Router",
      description: "Declarative routing for React apps",
      link: "https://reactrouter.com",
    },
    {
      id: 10,
      title: "Axios",
      description: "Promise based HTTP client for the browser and Node.js",
      link: "https://axios-http.com",
    },
  ]);

  return (
    <div className="container">
      <Data product={product} />
    </div>
  );
}

export default App;