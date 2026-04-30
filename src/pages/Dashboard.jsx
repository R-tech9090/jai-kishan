import React from 'react';
import { User, Store, Star, ArrowRight, ShieldCheck, TrendingUp, Globe2, ArrowUpRight } from 'lucide-react';

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Profile Header */}
      <div className="glass-panel card-3d" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '2rem', background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(16, 185, 129, 0.1))' }}>
        <div className="card-3d-content" style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)' }}>
          <User size={50} color="white" />
        </div>
        <div className="card-3d-content" style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', margin: 0 }}>Raju Kumar</h1>
            <ShieldCheck color="var(--primary)" size={28} />
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Verified Premium Farmer • Hubli, Karnataka</p>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
            <div><span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary)' }}>4.9</span> <Star size={16} fill="var(--secondary)" color="var(--secondary)" style={{ display: 'inline', verticalAlign: 'middle' }}/></div>
            <div><span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>120+</span> <span style={{ color: 'var(--text-muted)' }}>Orders Fulfilled</span></div>
            <div><span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>5</span> <span style={{ color: 'var(--text-muted)' }}>Crops Grown</span></div>
          </div>
        </div>
        <div className="card-3d-content">
          <button className="btn-primary" style={{ padding: '1rem 2rem' }}>Edit Profile</button>
        </div>
      </div>

      <div className="grid-cols-3">
        {/* Farm Stats */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
           <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <TrendingUp color="var(--primary)" size={20} /> Revenue Overview
           </h3>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)' }}>This Month</span>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹45,200</span>
              </div>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)' }}>Predicted Next Month</span>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary)' }}>₹52,000 <span style={{ fontSize: '0.8rem' }}>(+15%)</span></span>
              </div>
           </div>
        </div>

        {/* Subscription Buyers - Target Users */}
        <div className="glass-panel" style={{ gridColumn: 'span 2', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Store color="var(--secondary)" size={20} /> Your Subscription Buyers
            </h3>
            <button className="btn-outline" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>View All</button>
          </div>
          
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            Restaurants, Retailers, and Local Businesses subscribed to your farm for monthly/weekly deliveries.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { name: 'Udupi Grand Restaurant', type: 'Restaurant', sub: 'Weekly', crop: 'Tomatoes & Onions', amount: '200 Kg', color: '#f59e0b' },
              { name: 'FreshMart Supermarket', type: 'Retailer', sub: 'Monthly', crop: 'Potatoes', amount: '1 Ton', color: '#3b82f6' },
              { name: 'Gokul Cow Shed', type: 'Agri Business', sub: 'Weekly', crop: 'Fodder', amount: '500 Kg', color: '#10b981' }
            ].map((buyer, i) => (
              <div key={i} className="card-3d" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '1rem' }}>
                <div className="card-3d-content" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `rgba(${buyer.color === '#f59e0b' ? '245, 158, 11' : buyer.color === '#3b82f6' ? '59, 130, 246' : '16, 185, 129'}, 0.2)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Store size={20} color={buyer.color} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '600' }}>{buyer.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{buyer.type} • {buyer.sub} Subscription</p>
                  </div>
                </div>
                <div className="card-3d-content" style={{ textAlign: 'right' }}>
                  <h4 style={{ fontWeight: '600' }}>{buyer.amount}</h4>
                  <p style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>{buyer.crop}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Futuristic Feature: Carbon Credit Trading */}
      <div className="glass-panel" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '2rem', background: 'linear-gradient(135deg, rgba(2, 6, 23, 0.8), rgba(16, 185, 129, 0.15))', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
        <div style={{ flexShrink: 0 }}>
          <Globe2 size={64} color="var(--primary)" className="pulse-glow" style={{ borderRadius: '50%' }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0 }}>Live Carbon Credit Exchange</h3>
            <span style={{ padding: '0.25rem 0.75rem', background: 'rgba(16, 185, 129, 0.2)', color: 'var(--primary)', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>Passive Income</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', maxWidth: '600px' }}>
            Your 5 acres of zero-till farming has sequestered <strong style={{ color: 'white' }}>1.2 tons of CO₂</strong> this month. Global tech companies are bidding for your offsets.
          </p>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Current Market Price</p>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)' }}>₹4,850 <span style={{ fontSize: '1rem', color: '#10b981' }}><ArrowUpRight size={16}/>+12%</span></h2>
          <button className="btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}>Sell Credits Instantly</button>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
