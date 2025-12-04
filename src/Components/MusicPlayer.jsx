import React, { useState, useRef, useEffect } from "react";
import { 
  PlayButton, 
  PauseButton, 
  PreviousButton, 
  NextButton,
  ShuffleButton,
  RepeatButton,
  VolumeIcon,
  HeartIcon,
  DownloadIcon,
  QueueIcon
} from "./IconBtn";
import "./MusicPlayer.css";
import tracks from "./Track";

function MusicPlayer() {
  // State Management
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState("none");
  const [isLiked, setIsLiked] = useState(false);

  const audioRef = useRef(null);
  const progressBarRef = useRef(null);

  // Current track data
  const currentTrack = tracks[currentTrackIndex] || tracks[0];

  // Format Time Function
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  // Progress Calculation
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Audio Controls
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.error("Play error:", error);
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }

    audio.volume = volume;
  }, [isPlaying, currentTrackIndex, volume]);

  // Time and Loading Handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoading(false);
    };

    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);
    const handleEnded = () => {
      if (repeatMode === "one") {
        audio.currentTime = 0;
        audio.play();
      } else if (repeatMode === "all" || currentTrackIndex < tracks.length - 1) {
        handleNext();
      } else {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex, repeatMode]);


  
  // Seek Handler
  const handleSeek = (e) => {
    const seekTime = parseFloat(e.target.value);
    audioRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  // Volume Handler
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  // Track Navigation
  const handleNext = () => {
    if (isShuffled) {
      const randomIndex = Math.floor(Math.random() * tracks.length);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    }
    setCurrentTime(0);
  };

  const handlePrevious = () => {
    if (currentTime > 3) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
    } else {
      setCurrentTrackIndex((prev) => 
        prev === 0 ? tracks.length - 1 : prev - 1
      );
      setCurrentTime(0);
    }
  };

  // Play/Pause Handler
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  // Shuffle Handler
  const handleShuffle = () => {
    setIsShuffled(!isShuffled);
  };

  // Repeat Handler
  const handleRepeat = () => {
    const modes = ["none", "one", "all"];
    const currentIndex = modes.indexOf(repeatMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setRepeatMode(modes[nextIndex]);
  };

  // Like Handler
  const handleLike = () => {
    setIsLiked(!isLiked);
  };

 // Download Handler with Progress
const handleDownload = async () => {
  try {
    const track = currentTrack;
    
    // Agar src relative path hai to absolute banaye
    let audioUrl = track.src;
    
    // Check if it's a relative path
    if (!audioUrl.startsWith('http') && !audioUrl.startsWith('blob:')) {
      // Convert relative path to absolute URL
      audioUrl = window.location.origin + 
                 (audioUrl.startsWith('/') ? audioUrl : '/' + audioUrl);
    }
    
    // Create download link
    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = `${track.title.replace(/[^a-z0-9]/gi, '_')}.mp3`;
    
    // Add to document, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    alert(`Download started: ${track.title}`);
    
  } catch (error) {
    console.error('Download error:', error);
    alert('Download failed. Please check the audio URL.');
  }
};

  // Queue Handler
  const handleQueue = () => {
    alert(`Playlist:\n${tracks.map((t, i) => `${i + 1}. ${t.title} - ${t.artist}`).join('\n')}`);
  };

  return (
    <div className="Main-Container">
      
      {/* Player Header */}
      <div className="player-header">
        <h1>🎵 Music Player</h1>
        <p className="subtitle">Now Playing</p>
      </div>

      {/* Album Art Section */}
      <div className="album-section">
        <div className="album-cover-container">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="album-cover"
          />
          <div className="album-overlay">
            <button className="like-btn" onClick={handleLike}>
              <HeartIcon filled={isLiked} />
            </button>
          </div>
        </div>
      </div>

      {/* Track Info */}
      <div className="track-info">
        <h2 className="track-title">{currentTrack.title}</h2>
        <p className="track-artist">
          <span className="artist-icon">👤</span>
          {currentTrack.artist}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-container">
          <div className="time-display">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="progress-bar"
            ref={progressBarRef}
            style={{ "--progress": `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Player Controls */}
      <div className="player-controls">
        <div className="controls-main">
          <ShuffleButton onClick={handleShuffle} active={isShuffled} />

          <button 
            className="control-btn prev-btn" 
            onClick={handlePrevious}
            title="Previous"
          >
            <PreviousButton />
          </button>

          <button 
            className={`control-btn play-btn ${isPlaying ? 'playing' : ''}`}
            onClick={handlePlayPause}
            disabled={isLoading}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isLoading ? (
              <div className="loading-spinner"></div>
            ) : isPlaying ? (
              <PauseButton />
            ) : (
              <PlayButton />
            )}
          </button>

          <button 
            className="control-btn next-btn" 
            onClick={handleNext}
            title="Next"
          >
            <NextButton />
          </button>

          <RepeatButton onClick={handleRepeat} mode={repeatMode} />
        </div>

        {/* Volume Control */}
        <div className="controls-secondary">
          <div className="volume-control">
            <VolumeIcon />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
              style={{ "--volume": `${volume * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Additional Features */}
      <div className="player-features">
        <button 
          className="feature-btn download-btn"
          onClick={handleDownload}
          title="Download Track"
        >
          <DownloadIcon />
          <span style={{ marginLeft: '6px' }}>Download</span>
        </button>

        <button 
          className="feature-btn queue-btn"
          title="View Queue"
          onClick={handleQueue}
        >
          <QueueIcon />
          <span style={{ marginLeft: '6px' }}>Queue ({tracks.length})</span>
        </button>
      </div>

      {/* Track Counter */}
      <div className="track-counter">
        Track {currentTrackIndex + 1} of {tracks.length}
        {isShuffled && " • Shuffled"}
        {repeatMode !== "none" && ` • Repeat ${repeatMode}`}
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        preload="metadata"
      />
    </div>
  );
}

export default MusicPlayer;