import React, { useState, useRef, useEffect } from 'react';
import { Bot, TrendingDown, Leaf, Loader, User } from 'lucide-react';

const Assistant = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! I am your JaiKisan AI Assistant. Tell me what crops you have or ask me for market advice.", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setInput('');
    setIsTyping(true);

    try {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey || apiKey === 'your_gemini_api_key_here') {
          throw new Error("Please add your actual Gemini API Key to the .env file.");
        }

        const systemPrompt = "You are a helpful, professional AI assistant for farmers in India named JaiKisan Assistant. You provide advice on crop prices, where to sell, and what to grow. Keep answers brief (max 3 sentences).";
        
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: userMessage }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] }
          })
        });
        
        if (!response.ok) throw new Error("Gemini API Request Failed");
        const data = await response.json();
        const aiText = data.candidates[0].content.parts[0].text;
        
        setMessages(prev => [...prev, { text: aiText, isBot: true }]);
      } catch (error) {
        console.error(error);
        setMessages(prev => [...prev, { text: `Error: ${error.message}`, isBot: true, error: true }]);
      } finally {
        setIsTyping(false);
      }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>Real-time AI Assistant</h2>
        <p style={{ color: 'var(--text-muted)' }}>Get live AI-driven insights on what to grow, where to sell, and market trends.</p>
      </div>

      <div className="grid-cols-3">
        {/* Chat / Input Section */}
        <div className="glass-panel" style={{ gridColumn: 'span 2', padding: '2rem', display: 'flex', flexDirection: 'column', height: '600px' }}>
          <div ref={chatRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
             {messages.map((msg, i) => (
                <div key={i} className="animate-fade-in" style={{ 
                  alignSelf: msg.isBot ? 'flex-start' : 'flex-end', 
                  background: msg.isBot ? 'rgba(255,255,255,0.05)' : 'var(--primary)', 
                  color: msg.error ? '#ef4444' : 'white',
                  border: msg.isBot ? '1px solid var(--glass-border)' : 'none', 
                  padding: '1rem 1.5rem', 
                  borderRadius: msg.isBot ? '1.5rem 1.5rem 1.5rem 0' : '1.5rem 1.5rem 0 1.5rem', 
                  maxWidth: '80%' 
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', fontWeight: '600', color: msg.isBot ? 'var(--primary)' : 'rgba(255,255,255,0.8)' }}>
                     {msg.isBot ? <><Bot size={18} /> AI Assistant</> : <><User size={18} /> You</>}
                  </div>
                  <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{msg.text}</p>
                </div>
             ))}

             {isTyping && (
               <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', padding: '1rem 1.5rem', borderRadius: '1.5rem 1.5rem 1.5rem 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)' }}>
                     <Loader size={18} className="pulse-glow" style={{ animation: 'spin 1s linear infinite' }} /> Thinking...
                  </div>
               </div>
             )}
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <input 
              type="text" 
              placeholder="Ask anything about farming..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isTyping}
              style={{ flex: 1, background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'white', padding: '1rem 1.5rem', borderRadius: '1rem', outline: 'none' }} 
            />
            <button onClick={handleSend} disabled={isTyping} className="btn-primary" style={{ opacity: isTyping ? 0.7 : 1 }}>
              Ask AI
            </button>
          </div>
        </div>

        {/* Smart Insights Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Smart Price Protection */}
          <div className="glass-panel card-3d" style={{ padding: '1.5rem' }}>
             <div className="card-3d-content">
               <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <TrendingDown color="#ef4444" size={20} /> Smart Price Protection
               </h3>
               <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Potato prices are dropping fast in your region (-12% this week).</p>
               <div style={{ background: 'rgba(239, 68, 68, 0.1)', borderLeft: '3px solid #ef4444', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>
                 <p style={{ fontSize: '0.875rem', color: '#fca5a5' }}>Suggest delay. Hold in cold storage or sell to registered local chips manufacturer (Subscribed Buyer).</p>
               </div>
               <button className="btn-outline" style={{ width: '100%', fontSize: '0.875rem', padding: '0.5rem' }}>View Alternate Markets</button>
             </div>
          </div>

          {/* Local Food Prediction */}
          <div className="glass-panel card-3d" style={{ padding: '1.5rem' }}>
             <div className="card-3d-content">
               <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <Leaf color="var(--primary)" size={20} /> Next Season Prediction
               </h3>
               <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Based on local diet trends and climate predictions for next quarter:</p>
               <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.5rem' }}>
                 <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>92%</div>
                 <div>
                   <h4 style={{ fontWeight: '600' }}>Grow Ragi (Finger Millet)</h4>
                   <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>High demand expected.</p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assistant;
