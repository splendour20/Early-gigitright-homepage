import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustSection from './components/TrustSection'
import NewFooter from './components/NewFooter';

function App() {
  return (
    <div style={{ overflowX: 'hidden', width: '100%' }}>
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <TrustSection />
      <NewFooter />
    </div>
  )
}

export default App