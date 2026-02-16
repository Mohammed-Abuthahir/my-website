import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Project from './components/projects/Project';
import Skill from './components/Skill/Skill'
import Contact from './components/contact/Contact'
import Certificate from './components/certificates/Certificate'
import Resume from './components/resume/Resume'
import About from './components/About/About';
const App = () => {
  return (
    <div>
      <Router>
        <Navbar/>
        <main>
          <Routes>
            <Route path="/home" element={<Hero />} />
            <Route path ="/projects" element={<Project/>}/>
            <Route path="*" element={<Hero />} />
            <Route path="/skill" element={<Skill/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/certificate" element={<Certificate/>}/>
            <Route path="/resume" element={<Resume/>}/>
            <Route path ="/about" element={<About/>}/>
        </Routes>
        </main>
      </Router>
    </div>
  )
}

export default App