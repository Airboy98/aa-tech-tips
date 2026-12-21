import Collapsible from "react-collapsible";

export default function Tablet() {
  return (
    <>
      <div className="section-header">
        <h1>Tablet</h1>
      </div>

      <h2>Getting Started</h2>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Choosing a Tablet</button>
        }
      >
        <div className="package-grid">
          <div className="package-card wide-card">
            <h3>
              <u>Types</u>
            </h3>
            <h4>Decide based on your needs and budget</h4>
            <table className="package-table plain-middle">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Ideal for</th>
                  <th>Screen</th>
                  <th>Apps from</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>iPad</td>
                  <td>Ease of use, Apple ecosystem, creators</td>
                  <td>Full color</td>
                  <td>App Store</td>
                </tr>
                <tr>
                  <td>Android</td>
                  <td>More choices in size and price, note-taking</td>
                  <td>Full color</td>
                  <td>Google Play</td>
                </tr>
                <tr>
                  <td>Kindle</td>
                  <td>Reading e-books for low eye strain</td>
                  <td>E-ink</td>
                  <td>Kindle Store</td>
                </tr>
                <tr>
                  <td>reMarkable</td>
                  <td>Handwritten notes without distractions</td>
                  <td>E-ink</td>
                  <td>No app store</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="package-card">
            <h3>
              <u>Before You Buy</u>
            </h3>
            <h4>Applies to any tablet</h4>
            <ul>
              <li>
                <b>Size:</b> 8 inches is easier to hold, 11 inches or more is
                better for videos
              </li>
              <li>
                <b>Storage:</b> 256 GB is plenty for most people
              </li>
              <li>
                <b>Wi-Fi or Cellular:</b> Wi-Fi models cost less and work well
                at home, while cellular models need a data plan
              </li>
              <li>
                <b>Updates:</b> Older models may no longer get security updates
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">
            Drawing and Creativity
          </button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Tablet Strengths</u>
            </h3>
            <h4>Pick one that fits how you create</h4>
            <ul>
              <li>
                <b>iPad:</b> Best for drawing and painting thanks to the Apple
                Pencil
              </li>
              <li>
                <b>Android:</b> Great for sketching, notes and watching videos
              </li>
              <li>
                <b>Kindle:</b> Best for readers on the go and want to avoid eye
                strain
              </li>
              <li>
                <b>reMarkable:</b> Simulates the pen on paper experience for
                writing
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Sketching Apps</u>
            </h3>
            <h4>Great for drawing and creativity</h4>
            <ul>
              <li>
                <b>
                  <a
                    href="https://procreate.com/procreate"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Procreate
                  </a>
                  :
                </b>{" "}
                iPad favorite for $12.99, suited for the Apple Pencil for
                sketching and painting
              </li>
              <li>
                <b>
                  <a
                    href="https://www.sketchbook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sketchbook
                  </a>
                  :
                </b>{" "}
                Simple for beginners on iPad and Android, free with optional
                extras
              </li>
              <li>
                <b>
                  <a
                    href="https://www.adobe.com/products/fresco.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Adobe Fresco
                  </a>
                  :
                </b>{" "}
                Realistic watercolor and oil brushes for iPad, free to use
              </li>
              <li>
                <b>
                  <a
                    href="https://www.penup.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    PENUP
                  </a>
                  :
                </b>{" "}
                Coloring pages and drawing lessons for Samsung tablets
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <h2>iPad</h2>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Choosing a Model</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Models</u>
            </h3>
            <h4>All of them run iPadOS</h4>
            <ul>
              <li>
                <b>
                  <a
                    href="https://www.apple.com/ipad-11/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    iPad
                  </a>
                  :
                </b>{" "}
                Lowest price and the best fit for most people
              </li>
              <li>
                <b>
                  <a
                    href="https://www.apple.com/ipad-mini/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    iPad mini
                  </a>
                  :
                </b>{" "}
                Smallest and lightest, easy to hold in one hand
              </li>
              <li>
                <b>
                  <a
                    href="https://www.apple.com/ipad-air/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    iPad Air
                  </a>
                  :
                </b>{" "}
                Faster, with a choice of 11 or 13-inch screens
              </li>
              <li>
                <b>
                  <a
                    href="https://www.apple.com/ipad-pro/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    iPad Pro
                  </a>
                  :
                </b>{" "}
                Best screen and speed, made for professional work
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Integrates with the Apple ecosystem</h4>
            <ul>
              <li>
                Sign in with the same Apple Account as your iPhone to sync
                iCloud data
              </li>
              <li>
                Use apps you're familiar with on your iPhone, just on a bigger
                display
              </li>
              <li>
                <b>Handoff:</b> Start something on your iPhone and pick it up on
                your iPad
              </li>
              <li>
                <a
                  href="https://www.apple.com/ipad/compare/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Compare iPads from Apple
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Second Screen for Mac</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Use Sidecar</u>
            </h3>
            <h4>Extend your Mac's screen real estate</h4>
            <ol>
              <li>Place your iPad next to your Mac and unlock it</li>
              <li>On your Mac, click the Apple menu in the top left corner</li>
              <li>
                Click <b>System Settings</b>
              </li>
              <li>
                Click <b>Displays</b>
              </li>
              <li>
                Click <b>+</b> and choose your iPad
              </li>
              <li>
                Drag a window off the edge of your Mac's screen and onto your
                iPad
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Before you connect</h4>
            <ul>
              <li>
                Both devices need the same Apple Account with Wi-Fi and
                Bluetooth turned on
              </li>
              <li>Keep them within 30 feet of each other</li>
              <li>Plug your iPad into your Mac to keep it charged</li>
              <li>
                To stop, tap the disconnect button at the bottom of the iPad's
                sidebar
              </li>
              <li>Works with most Macs from 2016 or later</li>
              <li>
                <a
                  href="https://support.apple.com/en-us/102597"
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
        trigger={
          <button className="collapsible-trigger">Accessibility Options</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Screen Narration</u>
            </h3>
            <h4>Your iPad reads to you</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Accessibility</b>
              </li>
              <li>
                Tap <b>Read & Speak</b>
              </li>
              <li>
                Tap <b>Speak Screen</b> and turn it on
              </li>
              <li>Open something to read, like an email or web page</li>
              <li>
                Swipe down with two fingers from the top of the screen to start
                reading
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Use Dictation</u>
            </h3>
            <h4>Speak to type</h4>
            <ol>
              <li>Tap where you want to type</li>
              <li>Tap the microphone on the keyboard</li>
              <li>Speak at your normal pace</li>
              <li>Say "new line" to start a new line</li>
              <li>Tap the microphone again to stop</li>
            </ol>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Apps Side by Side</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Split the Screen</u>
            </h3>
            <h4>View 2 apps at once</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Multitasking & Gestures</b>
              </li>
              <li>
                Select <b>Windowed Apps</b>
              </li>
              <li>Open the first app so it fills the screen</li>
              <li>
                Swipe up slightly from the bottom of the screen to show the Dock
              </li>
              <li>
                Drag the second app from the Dock to the left or right edge of
                the screen
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Adjusting the view</h4>
            <ul>
              <li>You only need to change the setting once</li>
              <li>Drag the bar in the middle to give one app more room</li>
              <li>
                To go back to one app at a time, select <b>Full Screen Apps</b>{" "}
                in the same setting
              </li>
              <li>Steps are for iPadOS 26 or later</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Text and Zoom</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Make Text Bigger</u>
            </h3>
            <h4>Changes text in most apps</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Accessibility</b>
              </li>
              <li>
                Tap <b>Display & Text Size</b>
              </li>
              <li>
                Turn on <b>Bold Text</b> if you'd like thicker letters
              </li>
              <li>
                Tap <b>Larger Text</b>
              </li>
              <li>
                Turn on <b>Larger Accessibility Sizes</b>
              </li>
              <li>Drag the slider to the right</li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Zoom In</u>
            </h3>
            <h4>Magnify anything on the screen</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Accessibility</b>
              </li>
              <li>
                Tap <b>Zoom</b> and turn it on
              </li>
              <li>Double-tap the screen with three fingers to zoom in</li>
              <li>Drag three fingers to move around</li>
              <li>Double-tap with three fingers again to zoom out</li>
            </ol>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Find My iPad</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Turn On Find My</u>
            </h3>
            <h4>Do this before it goes missing</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>Tap your name at the top</li>
              <li>
                Tap <b>Find My</b>
              </li>
              <li>
                Tap <b>Find My iPad</b> and turn it on
              </li>
              <li>
                Turn on <b>Find My network</b> to find it even when it's offline
              </li>
              <li>
                Turn on <b>Send Last Location</b> in case the battery runs low
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>If It Goes Missing</u>
            </h3>
            <h4>Use another device to look for it</h4>
            <ul>
              <li>
                Open the <b>Find My</b> app on your iPhone or go to{" "}
                <a
                  href="https://www.icloud.com/find"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  iCloud.com/find
                </a>{" "}
                on any computer
              </li>
              <li>
                <b>Play Sound:</b> Helps you find it around the house
              </li>
              <li>
                <b>Lost Mode:</b> Locks your iPad and can show your phone number
                to whoever finds it
              </li>
              <li>
                If it was stolen, contact the police instead of going after it
                yourself
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>

      <h2>Android</h2>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Choosing a Model</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Popular Models</u>
            </h3>
            <h4>Hardware from reliable brands</h4>
            <ul>
              <li>
                <b>
                  <a
                    href="https://www.samsung.com/us/tablets/galaxy-tab-a/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Samsung Galaxy Tab A
                  </a>
                  :
                </b>{" "}
                Affordable and good for everyday use
              </li>
              <li>
                <b>
                  <a
                    href="https://www.samsung.com/us/tablets/galaxy-tab-s/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Samsung Galaxy Tab S
                  </a>
                  :
                </b>{" "}
                Sharper screen and faster, with an S Pen included on most models
              </li>
              <li>
                <b>
                  <a
                    href="https://www.amazon.com/b?node=221942416011"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Amazon Alexa Tablet
                  </a>
                  :
                </b>{" "}
                Replaces the Fire tablet, with Alexa and Kindle built in
              </li>
              <li>
                <b>
                  <a
                    href="https://www.lenovo.com/us/en/tablets/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Lenovo Tab
                  </a>
                  :
                </b>{" "}
                Budget-friendly choice for videos and browsing
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Before you buy</h4>
            <ul>
              <li>
                Sign in with the same Google Account as your Android phone to
                bring over your contacts and photos
              </li>
              <li>
                Avoid very cheap tablets from unknown brands since they use low
                quality parts and get fewer updates
              </li>
              <li>
                Some apps on the Google Play Store aren't compatible with some
                tablets
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Accessibility Options</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Screen Narration</u>
            </h3>
            <h4>Your tablet reads to you</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Accessibility</b>
              </li>
              <li>
                Tap <b>Select to Speak</b>, found under{" "}
                <b>Vision enhancements</b> on Samsung
              </li>
              <li>Turn on the shortcut</li>
              <li>Open something to read, like an email or web page</li>
              <li>
                Swipe up from the bottom with two fingers, or tap the
                accessibility button, then tap the text you'd like to hear
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Use Dictation</u>
            </h3>
            <h4>Speak to type</h4>
            <ol>
              <li>Tap where you want to type</li>
              <li>Tap the microphone on the keyboard</li>
              <li>Speak at your normal pace</li>
              <li>Tap the microphone again to stop</li>
            </ol>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Apps Side by Side</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Split the Screen</u>
            </h3>
            <h4>View 2 apps at once</h4>
            <ol>
              <li>Open the first app</li>
              <li>
                Swipe up from the bottom of the screen and hold to see your
                recent apps
              </li>
              <li>Tap the app's icon above its preview</li>
              <li>
                Tap <b>Split screen</b> or <b>Open in split screen view</b>
              </li>
              <li>Choose the second app</li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Adjusting the view</h4>
            <ul>
              <li>Drag the bar in the middle to give one app more room</li>
              <li>Drag the bar all the way to one side to close that app</li>
              <li>
                If you have buttons at the bottom of the screen, tap the recent
                apps button instead of swiping
              </li>
              <li>Some apps don't support split screen</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Text and Zoom</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Make Text Bigger</u>
            </h3>
            <h4>Names vary by brand</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Display</b>
              </li>
              <li>
                Tap <b>Display size and text</b> or <b>Font size and style</b>{" "}
                on Samsung tablets
              </li>
              <li>
                Drag the <b>Font size</b> slider to the right
              </li>
              <li>
                Turn on <b>Bold text</b> or <b>Bold font</b> if you'd like
                thicker letters
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Zoom In</u>
            </h3>
            <h4>Magnify anything on the screen</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Accessibility</b>
              </li>
              <li>
                Tap <b>Magnification</b>, found under <b>Vision enhancements</b>{" "}
                on Samsung
              </li>
              <li>Turn on the shortcut</li>
              <li>
                Swipe up from the bottom with two fingers, or tap the
                accessibility button, then tap where you'd like to zoom in
              </li>
              <li>Drag two fingers to move around</li>
            </ol>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Find My Tablet</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Turn On Find Hub</u>
            </h3>
            <h4>Do this before it goes missing</h4>
            <ol>
              <li>
                Open <b>Settings</b>
              </li>
              <li>
                Tap <b>Security & privacy</b>
              </li>
              <li>
                Tap <b>Lost device protection</b>, which may have a different
                name on some brands
              </li>
              <li>
                Tap <b>Find Hub</b>
              </li>
              <li>
                Make sure <b>Allow device to be located</b> is turned on
              </li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>If It Goes Missing</u>
            </h3>
            <h4>Use another device to look for it</h4>
            <ul>
              <li>
                Open the <b>Find Hub</b> app on an Android phone or go to{" "}
                <a
                  href="https://www.google.com/android/find"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find Hub
                </a>{" "}
                on any computer
              </li>
              <li>
                <b>Play sound:</b> Rings for 5 minutes, even if the tablet is on
                silent
              </li>
              <li>
                <b>Mark as lost:</b> Locks your tablet and can show your phone
                number to whoever finds it
              </li>
              <li>
                If it was stolen, contact the police instead of going after it
                yourself
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <h2>Kindle</h2>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Choosing a Model</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Models</u>
            </h3>
            <h4>All models use E-ink technology</h4>
            <ul>
              <li>
                <b>
                  <a
                    href="https://www.amazon.com/dp/B0FXJ8VZ39"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kindle
                  </a>
                  :
                </b>{" "}
                Smallest and lowest price
              </li>
              <li>
                <b>
                  <a
                    href="https://www.amazon.com/dp/B0GHTD6Q5C"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kindle Paperwhite
                  </a>
                  :
                </b>{" "}
                Larger screen and waterproof, the best fit for most readers
              </li>
              <li>
                <b>
                  <a
                    href="https://www.amazon.com/dp/B0GHT5P56N"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kindle Colorsoft
                  </a>
                  :
                </b>{" "}
                Shows book covers and pictures in color
              </li>
              <li>
                <b>
                  <a
                    href="https://www.amazon.com/kindlescribe"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kindle Scribe
                  </a>
                  :
                </b>{" "}
                Largest screen, with a pen for writing notes
              </li>
              <li>
                <b>
                  <a
                    href="https://www.amazon.com/amazon-kids/shop-amazon-kids-kindles"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kindle Kids
                  </a>
                  :
                </b>{" "}
                Comes with a kid-friendly cover and a year of children's books
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Before you buy</h4>
            <ul>
              <li>
                Needs an Amazon account, but a Kindle+ subscription is optional
              </li>
              <li>Versions with ads on the lock screen cost less</li>
              <li>
                Kindles from 2012 or earlier can no longer download new books
                from Amazon, but books already on them still open
              </li>
              <li>
                You can read Kindle books without a Kindle by using the free app
                on a phone, tablet or computer
              </li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">E-Ink Display</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>How It Works</u>
            </h3>
            <h4>Looks like printed paper</h4>
            <ul>
              <li>
                Uses tiny black and white particles instead of pixels on normal
                screens
              </li>
              <li>Easy to read outside in bright sunlight</li>
              <li>
                Battery lasts for weeks since it mostly uses power when the page
                changes
              </li>
              <li>
                Most Kindles have a soft built-in light for reading in the dark
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Made for reading</h4>
            <ul>
              <li>Too slow for watching videos or playing games</li>
              <li>
                Colors on the Colorsoft look softer than on a regular tablet
              </li>
              <li>The screen may flash when turning a page, which is normal</li>
              <li>A faint leftover image usually clears after a page or two</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={<button className="collapsible-trigger">Larger Text</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Make Text Bigger</u>
            </h3>
            <h4>Turns any book into large print</h4>
            <ol>
              <li>Open a book</li>
              <li>Tap near the top of the screen</li>
              <li>
                Tap <b>Aa</b>
              </li>
              <li>
                Tap <b>Font</b>
              </li>
              <li>
                Increase the <b>Size</b>
              </li>
              <li>
                Increase <b>Bold</b> for thicker letters
              </li>
              <li>Tap the page to return to your book</li>
            </ol>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Easier on the eyes</h4>
            <ul>
              <li>
                Swipe down from the top of the screen to adjust the brightness
              </li>
              <li>
                Many models have a <b>Warmth</b> setting that makes the screen
                less blue at night
              </li>
              <li>
                Many models have <b>Dark Mode</b>, which shows white text on a
                black page
              </li>
              <li>Larger text means turning pages more often</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      {/* <h2>E-Ink Displays</h2>
      <Collapsible
        trigger={<button className="collapsible-trigger">What Is E-Ink</button>}
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>How It Works</u>
            </h3>
            <h4>Looks like printed paper</h4>
            <ul>
              <li>
                Uses tiny black and white particles instead of a glowing screen
              </li>
              <li>Easy to read outside in bright sunlight</li>
              <li>
                Battery can last for weeks since it mostly uses power when the
                page changes
              </li>
              <li>Many have a soft built-in light for reading in the dark</li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Not ideal for everything</h4>
            <ul>
              <li>Too slow for watching videos or playing most games</li>
              <li>
                Most are black and white, and color models look softer than a
                regular tablet
              </li>
              <li>The screen may flash when turning a page, which is normal</li>
              <li>A faint leftover image usually clears after a page or two</li>
            </ul>
          </div>
        </div>
      </Collapsible>
      <Collapsible
        trigger={
          <button className="collapsible-trigger">Other E-Ink Tablets</button>
        }
      >
        <div className="package-grid">
          <div className="package-card">
            <h3>
              <u>Which to Use</u>
            </h3>
            <h4>Alternatives to Kindle</h4>
            <ul>
              <li>
                <b>
                  <a
                    href="https://www.kobo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Kobo
                  </a>
                  :
                </b>{" "}
                Borrow library books right on the device, no Amazon account
                needed
              </li>
              <li>
                <b>
                  <a
                    href="https://www.barnesandnoble.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Nook
                  </a>
                  :
                </b>{" "}
                From Barnes & Noble, with help available in stores
              </li>
              <li>
                <b>
                  <a
                    href="https://remarkable.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    reMarkable
                  </a>
                  :
                </b>{" "}
                Made for handwritten notes and marking up documents
              </li>
              <li>
                <b>
                  <a
                    href="https://www.boox.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Boox
                  </a>
                  :
                </b>{" "}
                Runs Android apps, including Kindle and Libby, but takes more
                setup
              </li>
            </ul>
          </div>
          <div className="package-card">
            <h3>
              <u>Good to Know</u>
            </h3>
            <h4>Before you switch</h4>
            <ul>
              <li>
                Books bought from one store usually don't open on another
                brand's e-reader
              </li>
              <li>Check if the pen is included or sold separately</li>
              <li>
                Choose a 10-inch or larger screen for very large text or
                full-page documents
              </li>
              <li>Try one in a store first if you can</li>
            </ul>
          </div>
        </div>
      </Collapsible> */}
    </>
  );
}
