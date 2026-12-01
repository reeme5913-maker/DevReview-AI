import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Page from "./pages/Page";
import Login from "./pages/Login";
import Dashboard from './pages/Dashboard'
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Page title="Landing Page" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route
            path="/upload"
            element={<Page title="Upload Code for AI Review" />}
          />
          <Route
            path="/review"
            element={<Page title="AI Code Review & Findings" />}
          />
          <Route
            path="/docs"
            element={<Page title="Automated Documentation" />}
          />
          <Route
            path="/tests"
            element={<Page title="Generated Unit Test Suites" />}
          />
          <Route
            path="/projects"
            element={<Page title="Team Projects Catalog" />}
          />
          <Route
            path="/team"
            element={<Page title="Team Members & Permissions" />}
          />
          <Route path="/github" element={<Page title="GitHub CI/CD" />} />
          <Route
            path="/portfolio"
            element={<Page title="Developer Portfolio" />}
          />
          <Route path="/settings" element={<Page title="Settings" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
