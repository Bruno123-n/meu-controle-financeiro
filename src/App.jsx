// import { useState } from 'react'
import Header from './components/Header/Header'
import MenuLateral from './components/MenuLateral/MenuLateral'
import Painel from './components/painel/Painel'
import './App.css'

function App() {

  return (
    <div className="aplicacao">
      <Header />
      <div className="layout">
        <MenuLateral />

        <main className="conteudo-principal">
          <Painel />
        </main>
      </div>
    </div>
  )
}

export default App
