import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const songs = [
    { title: "Indo Korean Jukebox", src: "/assets/indokoreanjukebox.mp3" },
    { title: "Rhythm 2", src: "/assets/rhythm-2.mp3" },
    { title: "Rhythm 3", src: "/assets/rhythm-3.mp3" },
    { title: "Rhythm 4", src: "/assets/rhythm-4.mp3" },
    { title: "Rhythm 5", src: "/assets/rhythm-5.mp3" },
  ];

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [liked, setLiked] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(new Audio(songs[0].src));

  // Format time as mm:ss
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  // Update progress + time while playing
  useEffect(() => {
    const audio = audioRef.current;

    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration);
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", updateProgress);
    };
  }, [currentSongIndex]);

  // Play / Pause
  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Next Song
  const playNext = () => {
    const nextIndex = (currentSongIndex + 1) % songs.length;
    setCurrentSongIndex(nextIndex);
    changeSong(nextIndex);
  };

  // Previous Song
  const playPrev = () => {
    const prevIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    setCurrentSongIndex(prevIndex);
    changeSong(prevIndex);
  };

  // Change Song
  const changeSong = (index) => {
    audioRef.current.pause();
    audioRef.current = new Audio(songs[index].src);
    audioRef.current.volume = volume;
    if (isPlaying) {
      audioRef.current.play();
    }
  };

  // Volume Control
  const handleVolume = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  // Like Button
  const toggleLike = () => {
    setLiked(!liked);
  };

  // Seek Progress
  const handleSeek = (e) => {
    const newTime = (e.target.value / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(e.target.value);
  };

  return (
    <div
      className="app"
      style={{
        backgroundImage: "url('/assets/musicbg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Logo */}
      <img
        src="/assets/logo.svg.png"
        alt="Lyricon Logo"
        style={{ width: "120px", marginBottom: "20px" }}
      />

      {/* Title */}
      <h1 style={{ color: "#fff", marginBottom: "10px" }}>Lyricon</h1>

      {/* Current Song Name */}
      <h2 style={{ color: "#ffeb3b", marginBottom: "20px" }}>
        {songs[currentSongIndex].title}
      </h2>

      {/* Player Controls */}
      <div className="controls">
        <button onClick={playPrev}>⏮️</button>
        <button onClick={togglePlayPause}>
          {isPlaying ? "⏸️" : "▶️"}
        </button>
        <button onClick={playNext}>⏭️</button>
      </div>

      {/* Progress Bar */}
      <div style={{ marginTop: "20px", width: "80%" }}>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          style={{ width: "100%" }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "white",
            fontSize: "14px",
            marginTop: "5px",
          }}
        >
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume */}
      <div style={{ marginTop: "20px", display: "flex", alignItems: "center" }}>
        <span style={{ color: "white", marginRight: "10px" }}>🔊</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolume}
        />
      </div>

      {/* Like Button */}
      <button
        onClick={toggleLike}
        style={{
          marginTop: "20px",
          fontSize: "20px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
        }}
      >
        {liked ? "❤️" : "🤍"}
      </button>
    </div>
  );
}

export default App;
