import "./style.css"
import "./utility.css"
function App() {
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
            <img src="search.svg" className = "invert img" alt="" />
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
            <div className="cc">
              <div className="cover-art"></div>
              <h3>Daily Mix</h3>
              <p>A collection of music tracks</p>
            </div>
            <div className="cc">
              <div className="cover-art"></div>
              <h3>Daily Mix</h3>
              <p>A collection of music tracks</p>
            </div>
            <div className="cc">
              <div className="cover-art"></div>
              <h3>Daily Mix</h3>
              <p>A collection of music tracks</p>
            </div>
            <div className="cc">
              <div className="cover-art"></div>
              <h3>Daily Mix</h3>
              <p>A collection of music tracks</p>
            </div>
            <div className="cc">
              <div className="cover-art"></div>
              <h3>Daily Mix</h3>
              <p>A collection of music tracks</p>
            </div>
            <div className="cc">
              <div className="cover-art"></div>
              <h3>Daily Mix</h3>
              <p>A collection of music tracks</p>
            </div>
            <div className="cc">
              <div className="cover-art"></div>
              <h3>Daily Mix</h3>
              <p>A collection of music tracks</p>
            </div>
          </div>
        </div>
        <div className="playbar">
          <p>No Track Selected</p>
          <button type="button" disabled>Play</button>
        </div>
      </div>
    </div>
  );
}
export default App;