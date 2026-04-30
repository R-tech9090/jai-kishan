import React, { useState, useEffect } from 'react';
import { Crosshair, Wind, ShieldAlert, Zap, Battery, Cpu, Activity } from 'lucide-react';

const Drones = () => {
  const [radarAngle, setRadarAngle] = useState(0);
  const [drones, setDrones] = useState([
    { id: 'AGRI-X1', status: 'Patrolling', battery: 84, task: 'Pest Detection', alert: false },
    { id: 'AGRI-X2', status: 'Charging', battery: 12, task: 'Standby', alert: false },
    { id: 'AGRI-X3', status: 'Active Spray', battery: 65, task: 'Micro-Nutrient Spraying', alert: true }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle(prev => (prev + 5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <Cpu color="var(--primary)" size={32} /> Autonomous Swarm Command
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>Deploy and manage your autonomous agricultural drone fleet in real-time.</p>
        </div>
        <button className="btn-primary" style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}>
          <Zap size={18} /> Deploy Full Swarm
        </button>
      </div>

      <div className="grid-cols-3 md:grid-cols-1">
        {/* Radar UI */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
          <h3 style={{ alignSelf: 'flex-start', fontSize: '1.25rem', fontWeight: '700', marginBottom: '2rem' }}>Airspace Radar</h3>
          
          <div style={{ position: 'relative', width: '250px', height: '250px', borderRadius: '50%', border: '2px solid rgba(16, 185, 129, 0.3)', background: 'rgba(16, 185, 129, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Grid Rings */}
            <div style={{ position: 'absolute', width: '180px', height: '180px', borderRadius: '50%', border: '1px solid rgba(16, 185, 129, 0.2)' }}></div>
            <div style={{ position: 'absolute', width: '100px', height: '100px', borderRadius: '50%', border: '1px solid rgba(16, 185, 129, 0.2)' }}></div>
            
            {/* Radar Sweep */}
            <div style={{ 
              position: 'absolute', width: '50%', height: '50%', top: 0, left: '50%', transformOrigin: 'bottom left', 
              background: 'linear-gradient(90deg, rgba(16,185,129,0.8) 0%, transparent 100%)', 
              transform: `rotate(${radarAngle}deg)`, opacity: 0.5 
            }}></div>

            {/* Drone Blips */}
            <div className="pulse-glow" style={{ position: 'absolute', top: '40px', left: '70px', width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></div>
            <div className="pulse-glow" style={{ position: 'absolute', bottom: '60px', right: '50px', width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%' }}></div>
            <div style={{ position: 'absolute', top: '120px', right: '120px', width: '6px', height: '6px', background: 'var(--secondary)', borderRadius: '50%' }}></div>
          </div>
          
          <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', width: '100%', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Wind Speed</p>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '700' }}><Wind size={16} color="#3b82f6"/> 12 km/h</h4>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Air Quality</p>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '700' }}><Activity size={16} color="var(--primary)"/> AQI 42</h4>
            </div>
          </div>
        </div>

        {/* Fleet Status */}
        <div className="glass-panel" style={{ gridColumn: 'span 2', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Active Drone Fleet</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {drones.map((drone, i) => (
              <div key={i} className="card-3d" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', border: drone.alert ? '1px solid rgba(239, 68, 68, 0.5)' : '1px solid var(--glass-border)', borderRadius: '1rem' }}>
                <div className="card-3d-content" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: drone.alert ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: drone.alert ? '#ef4444' : 'var(--primary)' }}>
                     <Crosshair size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '700', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {drone.id} 
                      {drone.alert && <ShieldAlert size={16} color="#ef4444" className="pulse-glow" />}
                    </h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Status: <span style={{ color: drone.alert ? '#ef4444' : 'var(--text-main)' }}>{drone.status}</span> • Task: {drone.task}</p>
                  </div>
                </div>
                
                <div className="card-3d-content" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                   <div style={{ textAlign: 'right' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                       <Battery size={16} color={drone.battery > 20 ? 'var(--primary)' : '#ef4444'} />
                       <span style={{ fontWeight: '600' }}>{drone.battery}%</span>
                     </div>
                     <div style={{ width: '80px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                       <div style={{ width: `${drone.battery}%`, height: '100%', background: drone.battery > 20 ? 'var(--primary)' : '#ef4444', borderRadius: '3px' }}></div>
                     </div>
                   </div>
                   <button className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', borderColor: drone.alert ? '#ef4444' : 'var(--primary)', color: drone.alert ? '#ef4444' : 'var(--primary)' }}>
                     {drone.alert ? 'Override Control' : 'View Camera Feed'}
                   </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Futuristic Overlay Alert */}
          <div style={{ marginTop: '2rem', padding: '1.25rem', background: 'linear-gradient(90deg, rgba(139, 92, 246, 0.1), transparent)', borderLeft: '4px solid #8b5cf6', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <Zap color="#8b5cf6" size={24} />
             <div>
               <h4 style={{ fontWeight: '600', color: '#a78bfa' }}>Quantum Prediction Alert</h4>
               <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Swarm AI predicts a 94% chance of locus swarm approaching from North in 14 hours. Pre-deploy defensive sonic nets?</p>
             </div>
             <button className="btn-primary" style={{ marginLeft: 'auto', background: '#8b5cf6', padding: '0.5rem 1rem' }}>Deploy Nets</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Drones;
