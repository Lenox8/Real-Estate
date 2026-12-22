import { StrictMode } from 'react'
import PropertyGallery from './components/projectos/PropertyGallery'
import App from './App.tsx'
import { AosInit } from './components/aos/aos.init.tsx'
import ReactDom from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Contact from './components/contact/Contact.tsx'

ReactDom.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}/>
        <Route path="/imoveis/:slug" element={<PropertyGallery />}/>
        <Route path="/contact" element={<Contact />}/>
      </Routes>
    </BrowserRouter>
    <AosInit />
  </StrictMode>
)
