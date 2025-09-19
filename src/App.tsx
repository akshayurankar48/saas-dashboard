import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import RightSidebar from './components/RightSidebar';
import Dashboard from './pages/Dashboard';
import OrderList from './pages/OrderList';

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMobileMenuClose = () => {
    setMobileOpen(false);
  };

  return (
    <ThemeProvider>
      <Router>
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar 
            mobileOpen={mobileOpen} 
            onMobileClose={handleMobileMenuClose}
          />
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Header onMobileMenuToggle={handleMobileMenuToggle} />
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                pt: '70px', // Account for header height
                pr: { xs: 0, lg: '320px' }, // Account for right sidebar width on large screens only
                backgroundColor: 'background.default',
                minHeight: '100vh',
              }}
            >
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/orders" element={<OrderList />} />
                <Route path="/projects" element={<Dashboard />} />
                <Route path="/courses" element={<Dashboard />} />
              </Routes>
            </Box>
          </Box>
          <RightSidebar />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
