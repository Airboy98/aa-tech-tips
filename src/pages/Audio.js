import Collapsible from "react-collapsible";
import "./audio.css";

export default function Audio() {
  return (
    <>
      <div className="section-header">
        <h1>Audio</h1>
      </div>

      <h2>Software</h2>
      <Collapsible
        trigger={<button className="collapsible-trigger">File Types</button>}
      >
        <div className="package-grid">
          <div className="package-card wide-card file-types">
            <h3>
              <u>Common Formats</u>
            </h3>
            <h4>Choose higher bitrate files for better quality</h4>
            <table className="package-table plain-middle">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Ideal for</th>
                  <th>
                    Bitrate
                    <br />
                    (kbps)
                  </th>
                  <th>Quality</th>
                  <th>Size</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>MP3</td>
                  <td>Greatest compatibility</td>
                  <td>320</td>
                  <td>Good</td>
                  <td>Small</td>
                </tr>
                <tr>
                  <td>AAC</td>
                  <td>Apple devices</td>
                  <td>256</td>
                  <td>Good</td>
                  <td>Small</td>
                </tr>
                <tr>
                  <td>M4B</td>
                  <td>Audiobooks</td>
                  <td>128</td>
                  <td>Good</td>
                  <td>Small</td>
                </tr>
                <tr>
                  <td>OGG</td>
                  <td>Games and free apps</td>
                  <td>320</td>
                  <td>Good</td>
                  <td>Small</td>
                </tr>
                <tr>
                  <td>WMA</td>
                  <td>Older Windows PCs</td>
                  <td>192</td>
                  <td>Good</td>
                  <td>Small</td>
                </tr>
                <tr>
                  <td>FLAC</td>
                  <td>CD copies for Windows</td>
                  <td>900</td>
                  <td>Best</td>
                  <td>Medium</td>
                </tr>
                <tr>
                  <td>ALAC</td>
                  <td>CD copies for Mac</td>
                  <td>900</td>
                  <td>Best</td>
                  <td>Medium</td>
                </tr>
                <tr>
                  <td>WAV</td>
                  <td>Recording and editing</td>
                  <td>1,411</td>
                  <td>Best</td>
                  <td>Large</td>
                </tr>
                <tr>
                  <td>AIFF</td>
                  <td>Editing on a Mac</td>
                  <td>1,411</td>
                  <td>Best</td>
                  <td>Large</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Audiobooks</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Which to Use</u>
            </h3>
            <h4>Listen without a subscription</h4>
            <ul>
              <li>
                <b>Libby:</b> Borrow from your public library with a library
                card
              </li>
              <li>
                <b>Hoopla:</b> Also uses your library card, but not every
                library offers it
              </li>
              <li>
                <b>LibriVox:</b> Classic books read by volunteers, no card
                needed
              </li>
              <li>
                <b>BARD:</b> From the Library of Congress for people who are
                blind or have trouble seeing or holding a book
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Apps</u>
            </h3>
            <h4>Popular free audiobooks</h4>
            <div className="store-grid">
              <a
                className="store-tile logo-tile captioned"
                href="https://libbyapp.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/libby.png" alt="" />
                <span>Libby</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://www.hoopladigital.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/hoopla.png" alt="" />
                <span>Hoopla</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://librivox.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/librivox.svg" alt="" />
                <span>LibriVox</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://www.loc.gov/nls/how-to-enroll/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/bard.png" alt="" />
                <span>BARD</span>
              </a>
            </div>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Media Players</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Which to Use</u>
            </h3>
            <h4>Play your music files</h4>
            <ul>
              <li>
                <b>iTunes:</b> Apple's older Windows app, now mainly for
                podcasts and audiobooks
              </li>
              <li>
                <b>Apple Music:</b> Plays your library on Mac and Windows, no
                subscription needed for music you own
              </li>
              <li>
                <b>Media Player:</b> Comes with Windows 11
              </li>
              <li>
                <b>Plexamp:</b> Free and plays your home music library anywhere
                from your Plex server
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Apps</u>
            </h3>
            <h4>Popular players</h4>
            <div className="store-grid">
              <a
                className="store-tile logo-tile captioned"
                href="https://www.apple.com/itunes/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/itunes.svg" alt="" />
                <span>iTunes</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://www.apple.com/apple-music/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/apple-music.svg" alt="" />
                <span>Apple Music</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://apps.microsoft.com/detail/9wzdncrfj3pt"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/media-player.svg" alt="" />
                <span>Media Player</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://www.plex.tv/plexamp/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/plexamp.png" alt="" />
                <span>Plexamp</span>
              </a>
            </div>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Music Editing</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Which to Use</u>
            </h3>
            <h4>Record, trim and mix audio</h4>
            <ul>
              <li>
                <b>Audacity:</b> Free for Windows and Mac, great for trimming
                songs and cleaning up recordings
              </li>
              <li>
                <b>GarageBand:</b> Free on Mac, iPhone and iPad with built-in
                instruments
              </li>
              <li>
                <b>Audition:</b> Adobe's professional editor for Mac and Windows
              </li>
              <li>
                <b>Logic Pro:</b> Apple's professional editor for Mac and iPad
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Apps</u>
            </h3>
            <h4>Popular editors</h4>
            <div className="store-grid">
              <a
                className="store-tile logo-tile captioned"
                href="https://www.audacityteam.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/audacity.svg" alt="" />
                <span>Audacity</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://www.apple.com/mac/garageband/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/garageband.png" alt="" />
                <span>GarageBand</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://www.adobe.com/products/audition.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/audition.svg" alt="" />
                <span>Audition</span>
              </a>
              <a
                className="store-tile logo-tile captioned"
                href="https://www.apple.com/logic-pro/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="images/audio/logic-pro.png" alt="" />
                <span>Logic Pro</span>
              </a>
            </div>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Ripping CDs</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>What It Is</u>
            </h3>
            <h4>Copying a CD to your computer</h4>
            <ul>
              <li>Saves the songs as files you can play without the CD</li>
              <li>The CD isn't changed or damaged</li>
              <li>Lets you put your music collection on your phone</li>
              <li>Most newer laptops need an external USB disc drive</li>
              <li>Digitize your CDs so you have your music accessible</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Windows</u>
            </h3>
            <h4>Using Media Player</h4>
            <ol>
              <li>Insert the CD into your disc drive</li>
              <li>
                Open <b>Media Player</b>
              </li>
              <li>Select your CD</li>
              <li>
                Click <b>Rip CD</b>
              </li>
              <li>
                Find the songs in your <b>Music</b> folder
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Mac</u>
            </h3>
            <h4>Using the Music app</h4>
            <ol>
              <li>Insert the CD into your disc drive</li>
              <li>
                Open the <b>Music</b> app
              </li>
              <li>
                Click <b>Yes</b> when asked to import the CD
              </li>
              <li>
                If nothing pops up, select your CD on the left and click{" "}
                <b>Import CD</b>
              </li>
              <li>
                Find the songs in your <b>Library</b>
              </li>
            </ol>
          </div>
        </div>
      </Collapsible>
      <h2>Hardware</h2>
      <Collapsible
        trigger={<button className="collapsible-trigger">Audio Brands</button>}
      >
        <div className="television hover-logos audio-brands">
          <table>
            <tr>
              <td>
                <a
                  href="https://www.apple.com/airpods/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/logos/apple.svg"
                    alt="Apple AirPods"
                    width="49"
                    height="60"
                  />
                </a>
              </td>
              <td>
                <a
                  href="https://www.audio-technica.com/en-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/audio/audio-technica.svg"
                    alt="Audio-Technica"
                    width="150"
                    height="17"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://www.beatsbydre.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/audio/beats.svg"
                    alt="Beats"
                    width="60"
                    height="60"
                  />
                </a>
              </td>
              <td>
                <a
                  href="https://www.bose.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/audio/bose.svg"
                    alt="Bose"
                    width="150"
                    height="19"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://www.jbl.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/audio/jbl.svg"
                    alt="JBL"
                    width="86"
                    height="60"
                  />
                </a>
              </td>
              <td>
                <a
                  href="https://www.samsung.com/us/mobile-audio/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/televisions/samsung.png"
                    alt="Samsung"
                    width="125"
                    height="19"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://www.sennheiser-hearing.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/audio/sennheiser.svg"
                    alt="Sennheiser"
                    width="150"
                    height="20"
                  />
                </a>
              </td>
              <td>
                <a
                  href="https://www.sonos.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/audio/sonos.svg"
                    alt="Sonos"
                    width="125"
                    height="26"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://electronics.sony.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/televisions/sony.png"
                    alt="Sony"
                    width="150"
                    height="40"
                  />
                </a>
              </td>
              <td>
                <a
                  href="https://www.soundcore.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/audio/soundcore.svg"
                    alt="Soundcore"
                    width="125"
                    height="21"
                  />
                </a>
              </td>
            </tr>
          </table>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Record Players</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>What You Need</u>
            </h3>
            <h4>Enjoy your vinyl collection again</h4>
            <ul>
              <li>
                <b>Turntable:</b> Spins the record and reads the grooves
              </li>
              <li>
                <b>Preamp:</b> Boosts the quiet signal from the turntable and is
                often built in
              </li>
              <li>
                <b>Speakers:</b> Powered speakers plug straight in, others need
                a receiver
              </li>
              <li>
                All-in-one players include everything, but the sound is more
                basic
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Record Care</u>
            </h3>
            <h4>Keep them sounding great</h4>
            <ul>
              <li>Hold records by the edges and label</li>
              <li>Brush off dust before playing</li>
              <li>Store records upright, never stacked flat</li>
              <li>Keep them away from heat and sunlight</li>
              <li>Replace a worn needle since it can damage your records</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Bluetooth Speakers</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>What to Look For</u>
            </h3>
            <h4>Music anywhere in the house or yard</h4>
            <ul>
              <li>Large, easy-to-feel buttons</li>
              <li>At least 10 hours of battery life</li>
              <li>
                A water resistance rating like IPX7 or IP67 for the pool or
                patio
              </li>
              <li>A USB-C charging port</li>
              <li>Lightweight with a handle or strap</li>
              <li>Loud enough to hear clearly outdoors</li>
              <li>Option to pair two speakers together for stereo sound</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Brands</u>
            </h3>
            <h4>Popular Bluetooth speakers</h4>
            <div className="store-grid">
              <a
                className="store-tile logo-tile"
                href="https://www.beatsbydre.com/products/speakers"
                target="_blank"
                rel="noopener noreferrer"
                title="Beats"
              >
                <img src="images/audio/beats.svg" alt="Beats" />
              </a>
              <a
                className="store-tile logo-tile"
                href="https://www.bose.com/c/speakers"
                target="_blank"
                rel="noopener noreferrer"
                title="Bose"
              >
                <img src="images/audio/bose.svg" alt="Bose" />
              </a>
              <a
                className="store-tile logo-tile"
                href="https://www.jbl.com/bluetooth-speakers/"
                target="_blank"
                rel="noopener noreferrer"
                title="JBL"
              >
                <img src="images/audio/jbl.svg" alt="JBL" />
              </a>
              <a
                className="store-tile logo-tile"
                href="https://www.soundcore.com/collections/speakers"
                target="_blank"
                rel="noopener noreferrer"
                title="Soundcore"
              >
                <img src="images/audio/soundcore.svg" alt="Soundcore" />
              </a>
            </div>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Smart Speakers</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>What They Do</u>
            </h3>
            <h4>Dedicated speaker for a voice assistant</h4>
            <ul>
              <li>
                Talk to a voice assistant summoned by name (mute button
                available)
              </li>
              <li>Amazon's Alexa, Apple's Siri or Google's Gemini</li>
              <li>
                Ask questions, play music, set timers, check calendar events and
                control smart home devices
              </li>
              <li>Call family and friends hands-free</li>
              <li>Wi-Fi and power required</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Brands</u>
            </h3>
            <h4>Popular smart speakers</h4>
            <div className="store-grid">
              <a
                className="store-tile logo-tile"
                href="https://www.amazon.com/echo"
                target="_blank"
                rel="noopener noreferrer"
                title="Amazon Echo"
              >
                <img src="images/iot/echo.png" alt="Amazon Echo" />
              </a>
              <a
                className="store-tile logo-tile"
                href="https://www.apple.com/homepod/"
                target="_blank"
                rel="noopener noreferrer"
                title="Apple HomePod"
              >
                <img src="images/iot/homepod.png" alt="Apple HomePod" />
              </a>
              <a
                className="store-tile logo-tile"
                href="https://www.sonos.com/en-us/shop/smart-speakers"
                target="_blank"
                rel="noopener noreferrer"
                title="Sonos"
              >
                <img src="images/audio/sonos.svg" alt="Sonos" />
              </a>
              <a
                className="store-tile logo-tile"
                href="https://store.google.com/us/category/nest_speakers?hl=en-US"
                target="_blank"
                rel="noopener noreferrer"
                title="Google Nest"
              >
                <img src="images/iot/nest.png" alt="Google Nest" />
              </a>
            </div>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Headphones</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Over-Ear</u>
            </h3>
            <h4>Best for comfort at home</h4>
            <ul>
              <li>Soft cushions surround your ears</li>
              <li>Large buttons and controls are easier to use</li>
              <li>Longest battery life, often 30 hours or more</li>
              <li>Bulkier to carry around</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Earbuds</u>
            </h3>
            <h4>Best for on the go</h4>
            <ul>
              <li>Small enough to fit in a pocket</li>
              <li>Charge inside their carrying case</li>
              <li>Come with different tip sizes for a snug fit</li>
              <li>Easier to misplace</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Open-Ear</u>
            </h3>
            <h4>Best for activities</h4>
            <ul>
              <li>
                Sit outside your ear canal so you can hear traffic and people
              </li>
              <li>Great for walks</li>
              <li>Comfortable if earbuds bother your ears</li>
              <li>Harder to hear in noisy places</li>
            </ul>
          </div>
        </div>
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Noise Cancelling</u>
            </h3>
            <h4>Suppresses external noise</h4>
            <ul>
              <li>
                External microphones listen to outside noise and negate it
              </li>
              <li>
                Works best on steady sounds like airplanes, fans and air
                conditioners
              </li>
              <li>Allows you to listen at a lower, safer volume</li>
              <li>Uses more battery</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Transparency Mode</u>
            </h3>
            <h4>Best of both worlds</h4>
            <ul>
              <li>Hear your music and surroundings</li>
              <li>Have a conversation without removing your headphones</li>
              <li>Use this mode when walking near traffic</li>
              <li>Also known as Ambient or Aware mode</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>AirPods as Hearing Aid</u>
            </h3>
            <h4>For mild to moderate hearing loss</h4>
            <ol>
              <li>
                Put in your AirPods Pro 2 or AirPods Pro 3 in a quiet room
              </li>
              <li>
                Open <b>Settings</b> on your iPhone and tap the name of your
                AirPods
              </li>
              <li>
                Tap <b>Hearing Health</b> {"->"} <b>Hearing Assistance</b>{" "}
                {"->"} <b>Set Up Hearing Assistance</b>
              </li>
              <li>
                Tap <b>Take a Hearing Test</b> and follow the steps to turn it
                on
              </li>
              <li>
                <a
                  href="https://support.apple.com/en-us/120992"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn more from Apple
                </a>
              </li>
            </ol>
          </div>
        </div>
      </Collapsible>
    </>
  );
}
