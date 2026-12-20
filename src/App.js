import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Tech101 from "./pages/Tech101";
import Computer from "./pages/Computer";
import Television from "./pages/Television";
import Audio from "./pages/Audio";
import Smartphone from "./pages/Smartphone";
import Tablet from "./pages/Tablet";
import Internet from "./pages/Internet";
import Streaming from "./pages/Streaming";
import Wearable from "./pages/Wearable";
import AI from "./pages/AI";
import Gaming from "./pages/Gaming";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Services from "./pages/Services";
import Baby from "./pages/baby";
import TechByte from "./pages/TechByte";
import TechByteSuccess from "./pages/TechByteSuccess";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import PageMeta from "./components/PageMeta";
// import Sonic from "/Sonic";

function App() {
  return (
    <>
      <div className="container">
        <BrowserRouter>
          <PageMeta />
          <Navbar />
          <Routes>
            {/* add home to the below path="/" to force the homepage at /home */}
            <Route path="/" element={<Home />} />
            <Route path="/tech101" element={<Tech101 />} />
            <Route path="/computer" element={<Computer />} />
            <Route path="/television" element={<Television />} />
            <Route path="/audio" element={<Audio />} />
            <Route path="/gaming" element={<Gaming />} />
            <Route path="/internet" element={<Internet />} />
            <Route path="/smartphone" element={<Smartphone />} />
            <Route path="/tablet" element={<Tablet />} />
            <Route path="/streaming" element={<Streaming />} />
            <Route path="/wearable" element={<Wearable />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/baby" element={<Baby />} />
            <Route path="/tech-byte" element={<TechByte />} />
            <Route path="/tech-byte/success" element={<TechByteSuccess />} />
            <Route path="/admin" element={<Admin />} />
            {/* <Route path="/sonic" element={<Sonic />} /> */}
            <Route path="/appointment" element={<Navigate to="/services" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
