import React from 'react';
import { Truck, MapPin, Users, CheckCircle, Clock } from 'lucide-react';

const Logistics = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Smart Logistic Pooling</h2>
          <p style={{ color: 'var(--text-muted)' }}>Group your deliveries with nearby farmers to automatically reduce transport costs.</p>
        </div>
        <button className="btn-primary">Create New Pool</button>
      </div>

      <div className="grid-cols-2">
        {/* Active Pools */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Available Trucks Near You</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              { route: 'Hubli -> Bangalore', available: '2 Tons', total: '10 Tons', farmers: 3, time: 'Departs in 4 hours', status: 'Filling Fast' },
              { route: 'Dharwad -> Yeshwanthpur', available: '500 Kg', total: '5 Tons', farmers: 4, time: 'Departs Tomorrow 6 AM', status: 'Almost Full' },
            ].map((pool, i) => (
              <div key={i} className="card-3d" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', padding: '1.5rem', borderRadius: '1rem', position: 'relative', overflow: 'hidden' }}>
                <div className="card-3d-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h4 style={{ fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={18} color="var(--primary)" /> {pool.route}</h4>
                    <span style={{ fontSize: '0.75rem', background: pool.status === 'Almost Full' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)', color: pool.status === 'Almost Full' ? '#fcd34d' : 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontWeight: '600' }}>{pool.status}</span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                      <Truck size={18} />
                      <span style={{ fontSize: '0.875rem' }}>Space: <strong style={{ color: 'white' }}>{pool.available}</strong> / {pool.total}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                      <Users size={18} />
                      <span style={{ fontSize: '0.875rem' }}><strong style={{ color: 'white' }}>{pool.farmers}</strong> Farmers sharing</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: '1.5rem', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: 'var(--primary)', width: pool.status === 'Almost Full' ? '90%' : '75%' }}></div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {pool.time}</span>
                    <button className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Join Pool</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Savings Calculator */}
        <div className="glass-panel" style={{ padding: '2rem', background: 'linear-gradient(to bottom right, rgba(16, 185, 129, 0.05), rgba(15, 23, 42, 0.8))' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '2rem' }}>Your Pooling Savings</h3>
          
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Total Cost Saved This Month</p>
            <h1 className="gradient-text pulse-glow" style={{ fontSize: '3.5rem', fontWeight: '800', display: 'inline-block', borderRadius: '50%' }}>₹12,450</h1>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Individual Transport Estimate</span>
              <span style={{ textDecoration: 'line-through', color: '#ef4444' }}>₹28,000</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '0.5rem', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              <span style={{ fontWeight: '600' }}>Pooled Transport Actual</span>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹15,550</span>
            </div>
          </div>
          
          <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
            <p style={{ fontSize: '0.875rem' }}>💡 <strong>Example:</strong> 5 Farmers ➡️ 1 Truck ➡️ You only paid 20% of the total freight cost!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logistics;
