import React from 'react';
import { CloudRain, Sun, ArrowUpRight, ArrowDownRight, Package, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Welcome Section & Weather */}
      <div className="grid-cols-3">
        <div className="glass-panel card-3d" style={{ gridColumn: 'span 2', padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(15, 23, 42, 0.6))' }}>
          <div className="card-3d-content">
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>Welcome back, <span className="gradient-text">Farmer Raju</span></h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '600px' }}>
              Your crops are looking great! Based on current market trends, wheat prices are up by 5% today. Ready to sell or plan your next harvest?
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/assistant" className="btn-primary" style={{ textDecoration: 'none' }}>Ask AI Assistant</Link>
              <Link to="/quality" className="btn-outline" style={{ textDecoration: 'none' }}>Check Crop Quality</Link>
            </div>
          </div>
        </div>

        {/* Weather Forecast */}
        <div className="glass-panel card-3d" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
           <div className="card-3d-content">
             <div style={{ position: 'relative', marginBottom: '1rem' }}>
               <Sun size={64} color="var(--secondary)" className="pulse-glow" style={{ borderRadius: '50%' }} />
               <CloudRain size={32} color="#3b82f6" style={{ position: 'absolute', bottom: '-10px', right: '-10px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))' }} />
             </div>
             <h3 style={{ fontSize: '2rem', fontWeight: '700', margin: '0.5rem 0' }}>28°C</h3>
             <p style={{ color: 'var(--text-muted)' }}>Partly Cloudy • Karnataka</p>
             <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '1rem', width: '100%' }}>
               <p style={{ fontSize: '0.875rem', color: 'var(--primary)' }}>Perfect day for harvesting!</p>
             </div>
           </div>
        </div>
      </div>

      {/* Prior Launch & Subscriptions */}
      <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: '1rem' }}>Quick Insights</h3>
      <div className="grid-cols-4 md:grid-cols-2 sm:grid-cols-1">
        {[
          { title: 'Prior Launch Orders', value: '12', subtitle: 'Harvest in 3 days', icon: <Package size={24} />, color: '#10b981', trend: '+3' },
          { title: 'Active Subscribers', value: '45', subtitle: 'Restaurants & Retailers', icon: <Users size={24} />, color: '#3b82f6', trend: '+5' },
          { title: 'Tomato Price/kg', value: '₹42', subtitle: 'Local Mandi', icon: <ArrowUpRight size={24} />, color: '#f59e0b', trend: '+₹2' },
          { title: 'Logistics Shared', value: '2', subtitle: 'Trips this week', icon: <ArrowDownRight size={24} />, color: '#8b5cf6', trend: 'Cost -40%' },
        ].map((stat, i) => (
          <div key={i} className="glass-panel card-3d" style={{ padding: '1.5rem' }}>
            <div className="card-3d-content">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ padding: '0.75rem', background: `rgba(${stat.color === '#10b981' ? '16, 185, 129' : stat.color === '#3b82f6' ? '59, 130, 246' : stat.color === '#f59e0b' ? '245, 158, 11' : '139, 92, 246'}, 0.1)`, color: stat.color, borderRadius: '0.75rem' }}>
                  {stat.icon}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: stat.trend.includes('-') && stat.title !== 'Logistics Shared' ? '#ef4444' : 'var(--primary)', background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.5rem', borderRadius: '0.5rem' }}>
                  {stat.trend}
                </span>
              </div>
              <h4 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>{stat.title}</h4>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.25rem' }}>{stat.value}</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{stat.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
