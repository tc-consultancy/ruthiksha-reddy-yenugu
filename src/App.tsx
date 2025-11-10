import Navigation from './components/Navigation'
import Herosection from './components/Herosection'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Footer from './components/Footer'

function App() {
  return (
    <div className='min-h-screen w-full'>
      <Navigation />
      <Herosection />
      <About />
      <Experience />
      <Skills />
      <Footer />
    </div>
  )
}

export default App
