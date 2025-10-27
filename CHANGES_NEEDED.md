# Changes Needed to Match gateremark.me Dimensions

## 1. ProfileCard Component Changes

### Original (from GitHub repo):
The repo likely had a 3D scene component with ThreeScene.jsx

### New ProfileCard.jsx (Replace existing):
```jsx
import React, { useEffect, useRef } from 'react';
import './ProfileCard.css';

const ProfileCard = () => {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      
      if (glow) {
        glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 255, 0, 0.3), transparent 50%)`;
      }
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      if (glow) {
        glow.style.background = 'transparent';
      }
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="profile-card-container">
      <div className="card-label">[Interactive ID Card]</div>
      <div className="profile-card" ref={cardRef}>
        <div className="card-glow" ref={glowRef}></div>
        <div className="card-content">
          <div className="card-header">
            <div className="github-icon">
              <svg viewBox="0 0 24 24" fill="#00ff00" width="24" height="24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </div>
            <div className="card-username">SuryaSai14</div>
          </div>
          
          <div className="card-body">
            <div className="id-card">
              <div className="id-photo">
                <img 
                  src="https://avatars.githubusercontent.com/u/154422463?v=4" 
                  alt="Surya Teja Devi" 
                />
              </div>
              <div className="id-info">
                <div className="id-field">
                  <span className="id-label">NAME</span>
                  <span className="id-value">Surya Teja Devi</span>
                </div>
                <div className="id-field">
                  <span className="id-label">ROLE</span>
                  <span className="id-value">Developer</span>
                </div>
                <div className="id-field">
                  <span className="id-label">SPEC</span>
                  <span className="id-value">Cybersecurity</span>
                </div>
                <div className="id-field">
                  <span className="id-label">LOCATION</span>
                  <span className="id-value">India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card-footer">
            <div className="card-badge">VERIFIED</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
```

## 2. ProfileCard CSS Changes

### New ProfileCard.css (Replace existing):
```css
.profile-card-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.card-label {
  color: #00ff00;
  font-size: 14px;
  opacity: 0.7;
}

.profile-card {
  position: relative;
  width: 380px;              /* KEY DIMENSION */
  height: 480px;             /* KEY DIMENSION */
  background: linear-gradient(145deg, #0a0a0a, #1a1a1a);
  border: 2px solid #00ff00;
  border-radius: 12px;
  transition: transform 0.1s ease;
  transform-style: preserve-3d;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(0, 255, 0, 0.2);
}

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
  transition: background 0.1s ease;
}

.card-content {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 24px;            /* KEY DIMENSION */
  z-index: 2;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 255, 0, 0.3);
}

.github-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 255, 0, 0.1);
  border-radius: 8px;
  padding: 4px;
}

.card-username {
  color: #00ff00;
  font-size: 16px;
  font-weight: bold;
}

.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.id-card {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(0, 255, 0, 0.3);
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.id-photo {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px;
}

.id-photo img {
  width: 140px;              /* KEY DIMENSION - Clear, non-pixelated */
  height: 140px;             /* KEY DIMENSION - Clear, non-pixelated */
  border-radius: 50%;
  border: 3px solid #00ff00;
  object-fit: cover;
  box-shadow: 0 0 20px rgba(0, 255, 0, 0.4);
}

.id-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.id-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(0, 255, 0, 0.2);
}

.id-field:last-child {
  border-bottom: none;
}

.id-label {
  color: #00ff00;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 1px;
  opacity: 0.7;
}

.id-value {
  color: #00ff00;
  font-size: 14px;
  font-weight: 500;
}

.card-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 16px;
  margin-top: auto;
  border-top: 1px solid rgba(0, 255, 0, 0.3);
}

.card-badge {
  background: rgba(0, 255, 0, 0.1);
  border: 1px solid #00ff00;
  color: #00ff00;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1px;
}

.profile-card:hover {
  box-shadow: 0 0 40px rgba(0, 255, 0, 0.4);
}

@media (max-width: 768px) {
  .profile-card {
    width: 320px;
    height: 420px;
  }

  .id-photo img {
    width: 120px;
    height: 120px;
  }
}
```

## 3. Terminal CSS Changes

### Update Terminal.css:
```css
.terminal-container {
  height: 100vh;
  width: 100vw;
  background-color: #000;
  color: #00ff00;
  display: flex;
  flex-direction: column;
  font-family: 'Courier New', Courier, monospace;
  font-size: 14px;
}

.terminal-header {
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #00ff00;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.header-title {
  font-size: 18px;
  font-weight: bold;
  color: #00ff00;
}

.header-subtitle {
  font-size: 12px;
  color: #00ff00;
  opacity: 0.8;
}

.terminal-nav {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 13px;
}

.terminal-nav span {
  color: #00ff00;
  cursor: pointer;
  transition: opacity 0.2s;
}

.terminal-nav span:not(:nth-child(even)):hover {
  opacity: 0.7;
  text-decoration: underline;
}

.terminal-nav span:nth-child(even) {
  cursor: default;
}

.terminal-main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* KEY DIMENSIONS - Match gateremark.me */
.terminal-left {
  width: 40%;                /* KEY DIMENSION */
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 1px solid #00ff00;
  padding: 40px;
}

.terminal-right {
  flex: 1;                   /* Takes remaining 60% */
  display: flex;
  flex-direction: column;
  padding: 20px;
  overflow: hidden;
}

.terminal-output {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  margin-bottom: 10px;
}

.terminal-output::-webkit-scrollbar {
  width: 8px;
}

.terminal-output::-webkit-scrollbar-track {
  background: #000;
}

.terminal-output::-webkit-scrollbar-thumb {
  background: #00ff00;
  border-radius: 4px;
}

.terminal-line {
  margin-bottom: 15px;
}

.command-line {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.prompt {
  color: #00ff00;
  white-space: nowrap;
}

.command-text {
  color: #00ff00;
}

.output-text {
  color: #00ff00;
  white-space: pre-wrap;
  word-wrap: break-word;
  line-height: 1.6;
  padding-left: 0;
}

.output-text a {
  color: #00ff00;
  text-decoration: underline;
}

.output-text a:hover {
  opacity: 0.7;
}

.terminal-input-container {
  display: flex;
  gap: 8px;
  align-items: center;
}

.terminal-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #00ff00;
  font-family: 'Courier New', Courier, monospace;
  font-size: 14px;
  caret-color: transparent;
}

.cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  background-color: #00ff00;
  animation: blink 1s infinite;
  margin-left: -8px;
}

@keyframes blink {
  0%, 49% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0;
  }
}

.terminal-footer {
  padding: 10px 20px;
  border-top: 1px solid #00ff00;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.footer-time {
  opacity: 0.8;
}

/* RESPONSIVE BREAKPOINTS - Match gateremark.me */
@media (max-width: 768px) {
  .terminal-main {
    flex-direction: column;
  }

  .terminal-left {
    width: 100%;
    min-height: 300px;
    border-right: none;
    border-bottom: 1px solid #00ff00;
  }

  .terminal-nav {
    flex-wrap: wrap;
    font-size: 11px;
  }

  .terminal-header {
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
}
```

## 4. App.js Changes

### Update App.js to remove ThreeScene:
```jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Terminal from './components/Terminal';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Terminal />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
```

## 5. Key Dimension Summary

### Main Layout:
- **Total viewport**: 100vw × 100vh
- **Left panel (ID card)**: 40% width
- **Right panel (terminal)**: 60% width (flex: 1)

### ID Card:
- **Card width**: 380px (desktop), 320px (mobile)
- **Card height**: 480px (desktop), 420px (mobile)
- **Profile photo**: 140px × 140px (desktop), 120px × 120px (mobile)
- **Border**: 2px solid #00ff00
- **Border radius**: 12px
- **Padding**: 24px

### Typography:
- **Header title**: 18px
- **Header subtitle**: 12px
- **Terminal text**: 14px
- **Nav links**: 13px
- **ID labels**: 10px (uppercase, bold, letter-spacing: 1px)
- **ID values**: 14px

### Colors:
- **Background**: #000 (pure black)
- **Text**: #00ff00 (pure green)
- **Borders**: #00ff00
- **Shadows**: rgba(0, 255, 0, 0.2) to rgba(0, 255, 0, 0.4)

### Spacing:
- **Header padding**: 15px 20px
- **Terminal padding**: 20px
- **Card gaps**: 12px, 20px, 24px
- **Line margin**: 15px

## 6. Files to Remove from GitHub Repo

Remove these if they exist:
- `ThreeScene.jsx`
- `ThreeScene.module.css`
- Any `.glb` 3D model files (namee.glb, pro.glb, etc.)
- `cyberpunk.css` (if exists)

## 7. Installation (if needed)

No new packages required. The implementation uses only:
- React (already installed)
- React Router DOM (already installed)
- CSS for styling

## Summary of Changes

1. **Replace ProfileCard** with ID card layout (not 3D scene)
2. **Update dimensions**: 
   - Card: 380px × 480px
   - Left panel: 40%
   - Right panel: 60%
3. **Add ID card fields**: NAME, ROLE, SPEC, LOCATION
4. **Update CSS** for exact spacing and colors
5. **Remove ThreeScene** component
6. **Keep terminal functionality** exactly as is
7. **Maintain responsive design** with proper breakpoints
