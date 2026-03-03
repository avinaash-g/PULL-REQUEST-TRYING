import React from 'react';
import Navbar from '../../components/layout/Navbar';
import googleLogo from '../../assets/images/google.png';


const Register = () => {
  return (
    <>
      <Navbar />
      <main style={styles.main}>
        <div style={styles.card}>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Enter your details to join the platform</p>
          
          <form style={styles.form}>
            <div style={styles.group}>
              <label style={styles.label}>Full Name</label>
              <input type="text" placeholder="Enter your name" style={styles.input} />
            </div>

            <div style={styles.group}>
              <label style={styles.label}>Email</label>
              <input type="email" placeholder="Enter your email" style={styles.input} />
            </div>
            
            <div style={styles.group}>
              <label style={styles.label}>Password</label>
              <input type="password" placeholder="••••••••" style={styles.input} />
            </div>

            <div style={styles.group}>
              <label style={styles.label}>Confirm Password</label>
              <input type="password" placeholder="••••••••" style={styles.input} />
            </div>

            <button type="submit" style={styles.button}>Register</button>
          </form>
          
          <div style={styles.divider}>
            <span style={styles.orText}>or</span>
          </div>

          <button style={styles.googleButton}>
            <div style={styles.googleIconWrapper}>
               <img src={googleLogo} alt="G" style={{ width: '18px' }} />
            </div>
            Sign up with Google
          </button>
          
          <p style={styles.footerText}>
            Already have an account? <a href="/login" style={{color: 'var(--brand-cyan)', textDecoration: 'none', fontWeight: '700'}}>Log in</a>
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
  title: { fontSize: '1.6rem', fontWeight: '750', marginBottom: '0.5rem', color: 'var(--text-primary)' },
  subtitle: { color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' },
  group: { marginBottom: '1.2rem', textAlign: 'left' },
  label: { display: 'block', marginBottom: '0.5rem', fontWeight: '700', fontSize: '0.9rem', color: 'var(--text-primary)' },
  input: {
    width: '100%',
    padding: '0.9rem 1rem',
    borderRadius: '12px',
    border: '1px solid var(--input-border)',
    background: 'var(--input-bg)',
    color: 'var(--text-primary)',
    boxShadow: 'var(--input-shadow)',
    outline: 'none',
    transition: 'var(--transition)'
  },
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
    marginTop: '0.5rem',
    boxShadow: '0 4px 15px rgba(0, 163, 224, 0.3)'
  },
  divider: { margin: '1.8rem 0', borderTop: '1px solid var(--input-border)', position: 'relative' },
  orText: {
    position: 'absolute',
    top: '-11px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'var(--card-bg)',
    padding: '0 15px',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)'
  },
  googleButton: {
    width: '100%',
    padding: '0.8rem',
    backgroundColor: 'var(--card-bg)',
    color: 'var(--text-primary)',
    border: '1px solid var(--input-border)',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    boxShadow: 'var(--input-shadow)',
    transition: 'var(--transition)'
  },
  googleIconWrapper: {
    backgroundColor: '#fff', 
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  footerText: { marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }
};

export default Register;