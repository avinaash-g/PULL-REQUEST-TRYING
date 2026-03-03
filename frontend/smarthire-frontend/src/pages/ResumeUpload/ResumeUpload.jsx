import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';

const ResumeUpload = () => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <>
      <Navbar />
      <main style={styles.main}>
        <div style={styles.card}>
          <h2 style={styles.title}>Upload Resume</h2>
          <p style={styles.subtitle}>Attach your resume for AI-powered analysis</p>
          
          <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
            <div style={styles.uploadBox}>
              <div style={styles.iconCircle}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              
              <label htmlFor="file-input" style={styles.uploadLabel}>
                {file ? file.name : "Click to upload or drag & drop"}
              </label>
              <input 
                id="file-input" 
                type="file" 
                accept=".pdf,.docx" 
                onChange={handleFileChange} 
                style={{ display: 'none' }} 
              />
              <p style={styles.fileHint}>Supports PDF, DOCX (Max 10MB)</p>
            </div>

            <button type="submit" style={styles.button} disabled={!file}>
              Analyze Resume
            </button>
          </form>
          
          <p style={styles.footerText}>
            Need help? <a href="#" style={{color: 'var(--brand-cyan)', textDecoration: 'none', fontWeight: '700'}}>Contact Support</a>
          </p>
        </div>
      </main>
    </>
  );
};

const styles = {
  main: { 
    flex: 1, 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: '2rem', 
    minHeight: '100vh',
    backgroundColor: 'var(--bg-body)',
    transition: 'var(--transition)'
  },
  card: {
    backgroundColor: 'var(--card-bg)',
    width: '100%',
    maxWidth: '420px',
    padding: '3rem',
    borderRadius: '24px',
    boxShadow: 'var(--shadow)',
    borderTop: '6px solid var(--brand-cyan)',
    textAlign: 'center',
    transition: 'var(--transition)'
  },
  title: { fontSize: '2rem', fontWeight: '750', marginBottom: '0.5rem', color: 'var(--text-primary)' },
  subtitle: { color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' },
  uploadBox: {
    border: '2px dashed var(--input-border)',
    borderRadius: '16px',
    padding: '2rem',
    marginBottom: '1.5rem',
    backgroundColor: 'var(--input-bg)',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px'
  },
  iconCircle: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0, 163, 224, 0.1)',
    color: 'var(--brand-cyan)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  uploadLabel: { fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)', cursor: 'pointer' },
  fileHint: { fontSize: '0.75rem', color: 'var(--text-secondary)' },
  button: {
    width: '100%',
    padding: '0.9rem',
    backgroundColor: 'var(--brand-cyan)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '700',
    cursor: 'pointer',
    fontSize: '1rem',
    boxShadow: '0 4px 15px rgba(0, 163, 224, 0.3)'
  },
  footerText: { marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }
};

export default ResumeUpload;