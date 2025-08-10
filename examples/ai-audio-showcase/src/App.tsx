import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { CustomVoicePage } from './pages/CustomVoicePage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AccountPage } from './pages/AccountPage';
import './index.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/documentation" element={<DocumentationPage />} />
          <Route path="/custom-voice" element={<CustomVoicePage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/account" element={<AccountPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
