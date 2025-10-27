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