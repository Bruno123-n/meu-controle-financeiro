import { useState } from "react";
import Header from "./components/Header/Header";
import MenuLateral from "./components/MenuLateral/MenuLateral";
import Painel from "./components/painel/Painel";
import "./App.css";

function App() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="aplicacao">
      <Header setMenuAberto={setMenuAberto} menuAberto={menuAberto}/>
      <div className="layout">
        <MenuLateral setMenuAberto={setMenuAberto} menuAberto={menuAberto} />

        {menuAberto && (
          <div onClick={() => setMenuAberto(false)} className="overlay"></div>
        )}

        <main className="conteudo-principal">
          <Painel />
        </main>
      </div>
    </div>
  );
}

export default App;
