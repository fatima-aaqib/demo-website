import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Store from './pages/Store'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Navbar variant="dark" /><Home /><Footer /></>} />
        <Route path="/store" element={<><Navbar variant="light" /><Store /><Footer /></>} />
        <Route path="/product/:id" element={<><Navbar variant="light" /><ProductDetail /><Footer /></>} />
        <Route path="/about" element={<><Navbar variant="light" /><About /><Footer /></>} />
        <Route path="/contact" element={<><Navbar variant="light" /><Contact /><Footer /></>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
