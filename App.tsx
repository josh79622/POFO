
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { SiteConfigProvider } from './context/SiteConfigContext';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Home } from './pages/Home';
import { ProjectList } from './pages/ProjectList';
import { ProjectDetail } from './pages/ProjectDetail';
import { Admin } from './pages/Admin';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        {/* SiteConfigProvider needs Router to access location hooks */}
        <SiteConfigProvider>
          <Layout>
            <Routes>
              {/* Platform Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/admin" element={<Admin />} />
              
              {/* User Portfolio Routes */}
              {/* Note: We use strict paths to avoid collisions if we add more platform pages */}
              <Route path="/:userId" element={<Home />} />
              <Route path="/:userId/projects" element={<ProjectList />} />
              <Route path="/:userId/projects/:id" element={<ProjectDetail />} />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </SiteConfigProvider>
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;
