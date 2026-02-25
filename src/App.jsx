import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from './components/Footer';

const App=()=> {

  return (
    <Router>
      <AnnouncementBar />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
