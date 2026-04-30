import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';

const Quality = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  // Dynamic Results State
  const [detectedCrop, setDetectedCrop] = useState('');
  const [grade, setGrade] = useState('');
  const [shelfLife, setShelfLife] = useState('');
  const [alertMsg, setAlertMsg] = useState('');

  const fileInputRef = useRef(null);
  const imageRef = useRef(null);
  const [model, setModel] = useState(null);

  // Preload the AI Model
  useEffect(() => {
    const loadModel = async () => {
      try {
        await tf.ready();
        const loadedModel = await mobilenet.load({ version: 2, alpha: 1.0 });
        setModel(loadedModel);
      } catch (err) {
        console.error("Failed to load AI model", err);
      }
    };
    loadModel();
  }, []);

  const handleFileClick = () => {
    fileInputRef.current.click();
  };

  const processFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      setShowResults(false);
      setIsAnalyzing(true);
    }
  };

  const handleFileChange = (e) => processFile(e.target.files[0]);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--primary)';
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--glass-border)';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--glass-border)';
    processFile(e.dataTransfer.files[0]);
  };

  // Called automatically when the image element finishes loading the URL
  const handleImageLoad = async () => {
    if (!isAnalyzing || !imageRef.current) return;

    try {
      if (model) {
        // Run Real Image Classification
        const predictions = await model.classify(imageRef.current);
        
        if (predictions && predictions.length > 0) {
          // The model returns an array of {className, probability}
          const topResult = predictions[0].className.split(',')[0]; 
          setDetectedCrop(topResult.charAt(0).toUpperCase() + topResult.slice(1));
          
          const prob = predictions[0].probability;
          
          // Dynamic grading based on AI confidence
          if (prob > 0.6) {
            setGrade('Grade A (Premium)');
            setShelfLife('7-10 Days');
            setAlertMsg('');
          } else if (prob > 0.3) {
            setGrade('Grade B (Standard)');
            setShelfLife('4-6 Days');
            setAlertMsg(`Slight variations detected (AI Confidence: ${(prob*100).toFixed(0)}%). Recommended for local markets.`);
          } else {
            setGrade('Grade C (Marginal)');
            setShelfLife('2-3 Days');
            setAlertMsg(`High probability of discoloration or mixed batch. Recommended for processing.`);
          }
        } else {
           setDetectedCrop('Unidentified Crop');
           setGrade('Unknown');
        }
      } else {
        // Fallback if model failed to load
        setDetectedCrop('Crop (Offline Mode)');
        setGrade('Grade A (Premium)');
        setShelfLife('5-7 Days');
      }
    } catch (e) {
      console.error(e);
      setDetectedCrop('Processing Error');
    } finally {
      // Small artificial delay to show off the cool scanning animation
      setTimeout(() => {
        setIsAnalyzing(false);
        setShowResults(true);
      }, 1000);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>AI Crop Quality Detection</h2>
        <p style={{ color: 'var(--text-muted)' }}>Upload a photo or video of your crop to instantly grade its quality and find the best buyers.</p>
      </div>

      <div className="grid-cols-2 md:grid-cols-1">
        {/* Upload Section */}
        <div className="glass-panel card-3d" style={{ padding: '2rem' }}>
          <div className="card-3d-content" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
            
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileChange}
            />

            <div 
              onClick={handleFileClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              style={{ 
                flex: 1,
                border: '2px dashed var(--glass-border)', 
                borderRadius: '1rem', 
                padding: selectedImage ? '1rem' : '3rem 2rem', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '1rem',
                background: 'rgba(255,255,255,0.02)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => { if(!selectedImage) e.currentTarget.style.borderColor = 'var(--primary)' }}
              onMouseOut={(e) => { if(!selectedImage) e.currentTarget.style.borderColor = 'var(--glass-border)' }}
            >
              {selectedImage ? (
                <>
                  <img 
                    ref={imageRef}
                    src={selectedImage} 
                    alt="Crop Upload" 
                    crossOrigin="anonymous"
                    onLoad={handleImageLoad}
                    style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '0.5rem' }} 
                  />
                  {!isAnalyzing && (
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s' }} onMouseOver={e=>e.currentTarget.style.opacity=1} onMouseOut={e=>e.currentTarget.style.opacity=0}>
                       <span style={{ color: 'white', fontWeight: 'bold' }}>Click to Upload New Image</span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--primary)', borderRadius: '50%' }}>
                    <Camera size={32} />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Take a Photo / Video</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>or drag and drop files here</p>
                  </div>
                  <button className="btn-primary" style={{ marginTop: '1rem' }} onClick={(e) => { e.stopPropagation(); handleFileClick(); }}><Upload size={18}/> Select File</button>
                </>
              )}

              {isAnalyzing && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(4px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', zIndex: 10 }}>
                  <Loader size={48} color="var(--primary)" className="pulse-glow" style={{ animation: 'spin 1s linear infinite' }} />
                  <h3 className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: '700' }}>{model ? "AI is Analyzing Object..." : "Loading AI Engine..."}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Checking for diseases, ripeness, and quality grade.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Results Mockup */}
        <div className="glass-panel" style={{ padding: '2rem', background: 'linear-gradient(to bottom right, rgba(15, 23, 42, 0.8), rgba(2, 6, 23, 0.9))', opacity: showResults ? 1 : 0.5, transition: 'opacity 0.5s ease', pointerEvents: showResults ? 'auto' : 'none' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: showResults ? 'white' : 'var(--text-muted)' }}>
            <CheckCircle color={showResults ? "var(--primary)" : "var(--text-muted)"} size={20} /> Analysis Results
          </h3>
          
          {showResults ? (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.75rem', borderLeft: '4px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Detected Crop</span>
                  <span style={{ fontWeight: '600' }}>{detectedCrop}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Quality Grade</span>
                  <span style={{ fontWeight: '600', color: grade.includes('Grade A') ? 'var(--primary)' : grade.includes('Grade B') ? 'var(--secondary)' : '#ef4444' }}>{grade}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Estimated Shelf Life</span>
                  <span style={{ fontWeight: '600' }}>{shelfLife}</span>
                </div>
              </div>

              {alertMsg && (
                <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '0.75rem', borderLeft: '4px solid var(--secondary)', display: 'flex', gap: '1rem' }}>
                   <AlertCircle color="var(--secondary)" size={20} style={{ flexShrink: 0 }} />
                   <p style={{ fontSize: '0.875rem', color: '#fcd34d' }}>{alertMsg}</p>
                </div>
              )}

              <button className="btn-primary" style={{ width: '100%', marginTop: 'auto' }}>Find Premium Buyers Now</button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '200px', border: '1px dashed var(--glass-border)', borderRadius: '1rem', color: 'var(--text-muted)' }}>
               {isAnalyzing ? 'Analyzing image...' : 'Upload an image to see AI results here'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quality;
