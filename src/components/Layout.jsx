import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="container" style={{ display: 'flex', gap: '2rem', padding: '2rem 1.5rem', flex: 1 }}>
        <div style={{ display: 'none' }} className="md-sidebar-wrapper">
          {/* We'll handle responsive sidebar later, showing it default for now */}
        </div>
        <div style={{ flexShrink: 0 }}>
            <Sidebar />
        </div>
        <main className="animate-fade-in" style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
