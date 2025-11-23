import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import logo from './assets/logo.png';
import './App.css';
import Navbar from './components/Navbar';
import FormularioContacto from './components/FormularioContacto';
import TextoInformativo from './components/TextoInformativo';
import Footer from './components/Footer';

function App() {
  return (
    <div className='gradiente'>
      <div className="container py-5">
          <div className="row">
              <div className="col-sm-12 col-md-8 col-lg-8 col-xl-8"><h1>ZUBIRI MANTEO</h1></div>
              <div className="col-sm-12 col-md-4 col-lg-4 col-xl-4">
                  <a className="navbar-brand" href="#" id="logo" style={{ backgroundImage: `url(${logo})` }}></a>
              </div>                      
          </div>        
          <div className="row">
                <Navbar />
          </div>
          <div className="row">
              <div className="col-sm-12 col-md-6 col-lg-6 col-xl-6">
                  <FormularioContacto />
              </div>
              <div className="col-sm-12 col-md-6 col-lg-6 col-xl-6 px-4">
                  <TextoInformativo />
              </div>
          </div>
          <Footer />
      </div>
    </div>
) ;
}

export default App
