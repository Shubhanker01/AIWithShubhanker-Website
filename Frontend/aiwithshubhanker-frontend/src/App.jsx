
import Header from "./components/Header"
import MainContent from "./components/MainContent"
import Footer from "./components/Footer"
import { Routes, Route } from "react-router"
import Notes from "./components/Notes"
import Blog from "./components/Blog"
import AboutMe from "./components/AboutMe"
function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/about" element={<AboutMe />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
