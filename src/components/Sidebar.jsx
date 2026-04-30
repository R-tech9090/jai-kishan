import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, LayoutDashboard, Sparkles, Truck, ScanLine, Cpu } from 'lucide-react';

const Sidebar = () => {
  const links = [
    { to: '/', icon: <Home size={20} />, label: 'Home' },
    { to: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { to: '/assistant', icon: <Sparkles size={20} />, label: 'AI Assistant' },
    { to: '/logistics', icon: <Truck size={20} />, label: 'Logistics' },
    { to: '/quality', icon: <ScanLine size={20} />, label: 'Quality Check' },
    { to: '/drones', icon: <Cpu size={20} />, label: 'Drone Swarm' },
  ];

  return (
    <div className="glass-panel" style={{ width: '250px', height: 'calc(100vh - 100px)', position: 'sticky', top: '80px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ marginBottom: '1rem' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>Menu</p>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.75rem 1rem',
              borderRadius: '0.75rem',
              color: isActive ? 'var(--primary)' : 'var(--text-main)',
              textDecoration: 'none',
              background: isActive ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
              transition: 'all 0.3s ease',
              fontWeight: isActive ? '600' : '400',
              border: isActive ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid transparent',
            })}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <div className="glass-panel" style={{ padding: '1rem', borderRadius: '1rem', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }} className="pulse-glow"></div>
            <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--primary)' }}>Market Active</span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mandi prices updated 5 mins ago.</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
