import React from "react";
import playBtn from "./play-button.png";
import pauseBtn from "./pause-button.png";
import nextBtn from "./next-button.png";
import prevBtn from "./previous.png";

// Basic IconButton component
const IconButton = ({ src, onClick, width = 24, height = 24, className = "" }) => {
  return (
    <button 
      onClick={onClick} 
      className={`icon-button ${className}`}
      style={{ 
        background: 'transparent', 
        border: 'none',
        cursor: 'pointer',
        padding: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <img src={src} alt="icon-btn" width={width} height={height} />
    </button>
  );
};

// SVG Icons for additional features
export const ShuffleButton = ({ onClick, active = false }) => {
  const color = active ? "#1db954" : "white";
  return (
    <button 
      onClick={onClick} 
      style={{
        background: 'transparent',
        border: 'none',
        color: color,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px',
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        transition: 'all 0.2s ease'
      }}
      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M18 4l3 3-3 3M18 20l3-3-3-3M3 7h14l-4 5M3 17h14l-4-5" />
      </svg>
    </button>
  );
};

export const RepeatButton = ({ onClick, mode = "none" }) => {
  const color = mode !== "none" ? "#1db954" : "white";
  return (
    <button 
      onClick={onClick} 
      style={{
        background: 'transparent',
        border: 'none',
        color: color,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px',
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        transition: 'all 0.2s ease'
      }}
      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
      onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M17 1l4 4-4 4M7 23l-4-4 4-4M3 12a9 9 0 0118 0l-4 4M21 12a9 9 0 01-18 0l4-4" />
        {mode === "one" && <circle cx="12" cy="12" r="2" fill="#1db954" />}
      </svg>
    </button>
  );
};

export const VolumeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M11 5L6 9H2v6h4l5 4V5zM19 9a5 5 0 010 6M15 8a3 3 0 010 4" />
  </svg>
);

export const HeartIcon = ({ filled = false }) => {
  const color = filled ? "#1db954" : "white";
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "#1db954" : "none"} stroke={color} strokeWidth="2">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  );
};

export const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
  </svg>
);

export const QueueIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M4 6h16M4 12h16M4 18h12" />
  </svg>
);

// Original buttons (using images)
export const PlayButton = ({ onClick }) => (
  <IconButton src={playBtn} onClick={onClick} width={28} height={28} />
);

export const PauseButton = ({ onClick }) => (
  <IconButton src={pauseBtn} onClick={onClick} width={28} height={28} />
);

export const NextButton = ({ onClick }) => (
  <IconButton src={nextBtn} onClick={onClick} />
);

export const PreviousButton = ({ onClick }) => (
  <IconButton src={prevBtn} onClick={onClick} />
);