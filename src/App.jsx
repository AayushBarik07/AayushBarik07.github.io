import { useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import Skills from './components/Skills'
import About from './components/About'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Experience from './components/Experience'
import Contact from './components/Contact'
import { Routes, Route } from 'react-router-dom'
import Journal from './components/Journal/journal'

function App() {
  // Always start at the top of the page on refresh
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden transition-colors duration-300">
      <Header />
      <main className="grow">
        <Routes>
          <Route path="/" element={
            <>
              <Home />
              <Skills />
              <About />
              <Projects />
              <Certifications />
              <Experience />
              <Contact />
            </>
          } />
          <Route path="/journal" element={<Journal />} />
        </Routes>
      </main>
    </div>
  )
}

export default App;