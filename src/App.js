
import video from './assets/Coding.mp4';
import logo from './assets/greenrock logo.jpeg';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


function App() {
  return (
    <div className="App">
      <div className="header">
        <div className="logo">
          <img src={logo} alt="Green Rock Logo" />
          <div className="tagline">Sustainable & Reliable Site Services</div>
        </div>
        <div className="menu">
          <img src="" alt="Hamburger icon" />
        </div>
      </div>
      <div className="body">
        <div className="anime">
          <DotLottieReact className='animation'
            src="https://lottie.host/8391974c-f9d9-40a6-a5bb-f23db28346fe/JscoELGZ1u.lottie"
            loop
            autoplay
          />
        </div>
        <h1>We're Launching Soon!! <br /> Jaja's Still Cooking</h1>
      </div>
      <div className="footer">
        &copy; 2026. made with <span className='heart'>❤</span> by Jaja
      </div>

    </div>
  );
}

export default App;
