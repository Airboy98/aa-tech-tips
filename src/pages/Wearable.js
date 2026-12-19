import Collapsible from "react-collapsible";
import "./wearable.css";

export default function Wearable() {
  return (
    <>
      <div className="section-header">
        <h1>Wearable</h1>
      </div>

      <h2>Apple Watch</h2>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Remote Control Camera</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Take a Photo from Your Wrist</u>
            </h3>
            <h4>Great for group shots</h4>
            <ol>
              <li>
                Press the side crown (scroll wheel) to bring up the app screen
              </li>
              <li>
                Swipe the screen or use the side crown to find the{" "}
                <b>Camera Remote</b> app
              </li>
              <li>Use your watch as a viewfinder for your iPhone's camera</li>
              <li>Tap the shutter button to capture the pic</li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Before you take the shot</h4>
            <ul>
              <li>
                Your iPhone needs to be within range (about 30 feet over
                Bluetooth)
              </li>
              <li>A 3-second countdown gives you time</li>
              <li>Prop your iPhone against something steady or use a tripod</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Turn on Flashlight</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Quick Light</u>
            </h3>
            <h4>Two taps away</h4>
            <ol>
              <li>Press the side button to bring up Control Center</li>
              <li>Scroll through the buttons and tap the flashlight icon</li>
              <li>Turn the side crown to adjust the brightness</li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Three light modes</h4>
            <ul>
              <li>
                Swipe left to switch between solid white, blinking white and red
              </li>
              <li>Red is easier on your eyes in the dark</li>
              <li>Press the side crown or swipe down to turn it off</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Medical ID / SOS</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Get Help Fast</u>
            </h3>
            <h4>Medical info and emergency calls</h4>
            <ol>
              <li>Press and hold the side button</li>
              <li>
                Locate the desired slider, top one for Medical ID and bottom for
                SOS
              </li>
              <li>Drag the slider from left to right to activate</li>
              <li>
                Keep holding the side button and a countdown starts before it
                calls automatically
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Before an emergency happens</h4>
            <ul>
              <li>
                <b>Activating SOS will contact emergency services!</b>
              </li>
              <li>
                Non-cellular watches need to be connected to an iPhone or Wi-Fi
              </li>
              <li>
                Set up your Medical ID in the <b>Health</b> app on your iPhone
              </li>
              <li>
                <a
                  href="https://support.apple.com/en-us/108374"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn more from Apple
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Ping iPhone</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Find Your iPhone</u>
            </h3>
            <h4>Ping it from your wrist</h4>
            <ol>
              <li>Press the side button to bring up Control Center</li>
              <li>Scroll through the buttons and tap the iPhone icon</li>
              <li>A pulse sound will play over your iPhone's speakers</li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>More useful tips</h4>
            <ul>
              <li>
                Tap and hold the iPhone icon to also flash the iPhone's
                flashlight
              </li>
              <li>
                Your iPhone needs to be within range (about 30 feet over
                Bluetooth) or on the same Wi-Fi
              </li>
              <li>
                Newer models can point you in the right direction and show how
                far away it is
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <h2>Hardware</h2>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Wearable Devices</button>
        }
      >
        <div className="television hover-logos">
          <table>
            <tr>
              <td>
                <a
                  href="https://www.apple.com/watch/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/wearables/apple-watch.png"
                    alt="Apple Watch"
                    width="150"
                    height="35"
                  />
                </a>
              </td>
              <td>
                <a
                  href="https://www.samsung.com/us/watches/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/wearables/galaxy-watch.svg"
                    alt="Samsung Galaxy Watch"
                    width="150"
                    height="60"
                  />
                </a>
              </td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://www.fitbit.com/global/us/home"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/wearables/fitbit.png"
                    alt="Fitbit"
                    width="150"
                    height="40"
                  />
                </a>
              </td>
              <td>
                <a
                  href="https://store.google.com/category/watches?hl=en-US"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="images/wearables/pixel-watch.png"
                    alt="Google Pixel Watch"
                    width="150"
                    height="60"
                  />
                </a>
              </td>
            </tr>
          </table>
        </div>
      </Collapsible>
    </>
  );
}
