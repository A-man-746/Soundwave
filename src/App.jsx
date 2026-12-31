import { useRef, useState } from "react";
import { songs } from "./songs";
import "./style.css";
import "./utility.css";
import { getSongs } from "./itunes.js";
import { recommendations } from "./recommendations.js";
getSongs("Russian Bandana", 1).then(console.log);
function App() {
  const audioRef = useRef(null);
  // const [songs,setSongs] = useState([]);
  // const [message,setMessage] = useState("Loading Recommendations....")`;
  const [current, setCurrent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  function playSong(index) {
    const audio = audioRef.current;
    if (index !== current) {
      audio.src = songs[index].src;
      setCurrent(index);
    }
    audio.play().catch(console.error);
  }
  function togglePlay() {
    if (current == null) playSong(0);
    else if (isPlaying) audioRef.current.pause();
    else playSong(current);
  }
  function next() {
    playSong(current === null ? 0 : (current + 1) % songs.length);
  }

  function prev() {
    playSong(current === null ? 0 : (current - 1 + songs.length) % songs.length);
  }

  return (
    <div className="container">
      <div className="left">
        <div className="home bg-grey rounded m-1">
          <h2>SoundWave</h2>
          <div className="homeSp">
            <img src="home.svg" className="invert img" alt="" />
            <h3>Home</h3>
          </div>
          <div className="searchSp">
            <img src="search.svg" className="invert img" alt="" />
            <h3>Search</h3>
          </div>
        </div>
        <div className="library bg-grey rounded m-1 p-1">
          <div className="heading">
            <img src="playlist.svg" className="invert img" alt="" />
            <h3>Your Library</h3>
          </div>
          <div className="footer">
            <div>
              <a href="https://www.spotify.com/in-en/legal/">Legal</a>
            </div>

            <div>
              <a href="https://www.spotify.com/in-en/safetyandprivacy/">Safety &amp; Privacy Center</a>
            </div>

            <div>
              <a href="https://www.spotify.com/in-en/legal/privacy-policy/">Privacy Policy</a>
            </div>

            <div>
              <a href="https://www.spotify.com/in-en/legal/cookies-policy/">Cookies</a>
            </div>

            <div>
              <a href="https://www.spotify.com/in-en/legal/privacy-policy/#s3">About Ads</a>
            </div>

            <div>
              <a href="https://www.spotify.com/in-en/accessibility/">Accessibility</a>
            </div>
            <div>
              <a href="https://www.spotify.com/legal/cookies-policy/">Cookies</a>
            </div>
          </div>
        </div>
      </div>
      <div className="right bg-grey">
        <div className="header p-1">
          <div className="nav m-1 p-1">
            <img src="left.svg" className="invert img leftArrow" alt="" />
            <img src="right.svg" className="invert img rightArrow" alt="" />
          </div>
          <div className="buttons flex m-1 p-1">
            <button className="loginBtn" type="button">Log in</button>
            <button className="signupBtn" type="button">Sign up</button>
          </div>
        </div>
        <div className="playlists">
          <h1 className="m-1 padding_bottom">Top Recommendations</h1>
          <div className="card-container">
            {songs.map((song, index) => (
              <div className="cc" key={song.id} onClick={() => playSong(index)}>
                <div className="cover-wrap">
                  <img src={song.cover} alt={song.title} className="cover-art" />
                  <div className="play">
                    <img src="playButton.svg" alt="Play" />
                  </div>
                </div>
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="playbar">
          <p className="nowPlaying">
            {current === null ? "No track selected" : songs[current].title}
          </p>
          <div className="songButtons">
            <img src="/prev.svg" alt="Previous" onClick={prev} />
            <img src={isPlaying ? "/pause.svg" : "/play.svg"} alt="Play or pause" onClick={togglePlay} />
            <img src="/next.svg" alt="Next" onClick={next} />
          </div>
          <audio
            ref={audioRef}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={next}
          />
        </div>
      </div>
    </div>
  );
}
export default App;