import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./Components/Pages/Home.jsx";
import App from "./App.jsx";
import About from "./Components/Pages/About.jsx";
import Github from "./Components/Pages/Github.jsx";
import NotFound from "./Components/Pages/NotFound.jsx";
import Privacy from "./Components/Pages/Privacy.jsx";
import Services from "./Components/Pages/Services.jsx";
import Terms from "./Components/Pages/Terms.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route path="" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/github" element={<Github />} />
          <Route path="/notfound" element={<NotFound />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/services" element={<Services />} />
          <Route path="/terms" element={<Terms />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
