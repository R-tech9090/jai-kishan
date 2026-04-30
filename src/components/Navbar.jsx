import React, { useState, useRef } from 'react';
import { Mic, User, Bell, Search, LogOut, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isListening, setIsListening] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  
  // Voice feature states
  const [voiceText, setVoiceText] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  const recognitionRef = useRef(null);

  const handleVoiceInteraction = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Voice Recognition is not supported. Please use Chrome/Edge on localhost or HTTPS.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch(e) {}
      }
      window.speechSynthesis.cancel();
      setIsListening(false);
      setVoiceText('');
      setAiResponse('');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = 'hi-IN'; // Configured for Hindi/Indian English
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceText('Listening to you...');
        setAiResponse('');
        window.speechSynthesis.cancel();
      };

      recognition.onresult = async (event) => {
        const transcript = event.results[0][0].transcript;
        setVoiceText(`You: "${transcript}"`);
        setIsListening(false);
        setAiResponse('AI is thinking...');

        try {
          const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
          if (!apiKey || apiKey === 'your_gemini_api_key_here') {
             setAiResponse("Please add your Gemini API Key in the .env file.");
             setIsListening(false);
             return;
          }

          const systemPrompt = "You are JaiKisan, an AI assistant for farmers in India. Answer in one short, helpful sentence in Hindi or English.";
          
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: transcript }] }],
              systemInstruction: { parts: [{ text: systemPrompt }] }
            })
          });
          
          const data = await response.json();
          const aiText = data.candidates[0].content.parts[0].text;
          
          setAiResponse(`JaiKisan: ${aiText}`);

          const utterance = new SpeechSynthesisUtterance(aiText);
          utterance.lang = 'hi-IN'; // Indian voice
          utterance.rate = 0.9; // Slightly slower for clarity
          window.speechSynthesis.speak(utterance);
          
          setTimeout(() => {
            setVoiceText('');
            setAiResponse('');
          }, 10000);

        } catch (error) {
          console.error("AI Error:", error);
          setAiResponse("Sorry, I couldn't connect to Gemini AI right now.");
        }
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          setVoiceText(`Error: Microphone access denied. Please allow mic permissions.`);
        } else if (event.error === 'network') {
          setVoiceText(`Error: Network issue or insecure connection. Speech recognition requires HTTPS or localhost.`);
        } else {
          setVoiceText(`Error: Please try speaking again.`);
        }
        setTimeout(() => setVoiceText(''), 4000);
      };

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
      alert("Could not start microphone. If you are accessing this from a phone on a local network (HTTP), browsers block microphone access for security. Please test on localhost.");
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 2) {
      setIsSearching(true);
      try {
        const response = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${query}&limit=5&origin=*`);
        const data = await response.json();
        const results = data[1].map((title, index) => ({ title, link: data[3][index] }));
        setSearchResults(results);
      } catch (error) {
        console.error("Search error:", error);
      }
      setIsSearching(false);
    } else {
      setSearchResults([]);
    }
  };

  return (
    <nav className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 50, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '0 0 1.5rem 1.5rem', borderTop: 'none' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
        <img src="/logo.png" alt="JaiKisan Logo" style={{ height: '40px', width: '40px', objectFit: 'contain' }} />
        <h1 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: '800', margin: 0 }}>जयKisan</h1>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        
        {/* Voice Operator Widget */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          {(voiceText || aiResponse) && (
            <div className="glass-panel animate-fade-in" style={{ position: 'absolute', right: '110%', top: '50%', transform: 'translateY(-50%)', padding: '0.75rem 1rem', width: '280px', background: 'rgba(15, 23, 42, 0.9)', borderRadius: '1rem', border: '1px solid var(--primary)', pointerEvents: 'none' }}>
              {voiceText && <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{voiceText}</p>}
              {aiResponse && <p style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: '600' }}>{aiResponse}</p>}
            </div>
          )}
          
          <button 
            onClick={handleVoiceInteraction}
            className={`btn-primary ${isListening ? 'pulse-glow' : ''}`} 
            style={{ borderRadius: '2rem', padding: '0.5rem 1.5rem', background: isListening ? '#ef4444' : 'var(--primary)', border: 'none', color: 'white', display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer', transition: 'all 0.3s ease' }}
          >
            {isListening ? (
               <div className="voice-waves">
                  <span></span><span></span><span></span><span></span><span></span>
               </div>
            ) : (
               <>
                 <Mic size={18} />
                 <span>Speak Now</span>
               </>
            )}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
          <div style={{ position: 'relative' }}>
            {showSearch ? (
              <input 
                type="text" 
                placeholder="Real-time crop search..." 
                value={searchQuery}
                onChange={handleSearch}
                autoFocus
                onBlur={() => setTimeout(() => setShowSearch(false), 200)}
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', padding: '0.5rem 1rem', borderRadius: '2rem', color: 'white', width: '250px', outline: 'none' }}
              />
            ) : (
              <button onClick={() => setShowSearch(true)} style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', transition: 'color 0.3s' }} onMouseOver={e => e.currentTarget.style.color='var(--primary)'} onMouseOut={e => e.currentTarget.style.color='var(--text-muted)'}>
                <Search size={20} />
              </button>
            )}

            {/* Search Dropdown */}
            {searchResults.length > 0 && showSearch && (
              <div className="glass-panel" style={{ position: 'absolute', top: '120%', right: 0, width: '300px', display: 'flex', flexDirection: 'column', padding: '0.5rem', background: 'var(--bg-darker)' }}>
                {isSearching && <p style={{ padding: '0.5rem', fontSize: '0.8rem' }}>Loading...</p>}
                {searchResults.map((res, i) => (
                  <a key={i} href={res.link} target="_blank" rel="noreferrer" style={{ padding: '0.75rem', color: 'var(--text-main)', textDecoration: 'none', borderBottom: i === searchResults.length-1 ? 'none' : '1px solid var(--glass-border)', fontSize: '0.875rem' }}>
                    {res.title}
                  </a>
                ))}
              </div>
            )}
          </div>
          
          <button style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', transition: 'color 0.3s', position: 'relative' }}>
            <Bell size={20} />
            <span style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', background: 'var(--secondary)', borderRadius: '50%' }}></span>
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.75rem', borderRadius: '2rem', border: '1px solid var(--glass-border)' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user?.name || 'Farmer'}</span>
            <button onClick={logout} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', marginLeft: '0.5rem' }} title="Logout">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
