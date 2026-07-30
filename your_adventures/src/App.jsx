import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToHash from "./ScrollToHash.jsx";
import Home from "./pages/Home.jsx";
import ExperienceDetail from "./pages/ExperienceDetail.jsx";

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experiences/:slug" element={<ExperienceDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
