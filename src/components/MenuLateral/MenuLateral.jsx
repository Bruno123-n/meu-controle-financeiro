import { useState } from "react";
import "./MenuLateral.css";

export default function MenuLateral() {
  const paginas = ["receitas", "despesas", "lancamentos", "configuracoes"];

  const [paginaAtiva, setPaginaAtiva] = useState("receitas");

  function verificarPaginaAtiva(pagina) {
    return paginaAtiva === pagina ? `${pagina} ativo` : pagina;
  }
  return (
    <div className="menu-lateral">
      <nav className="menu-L">
        <ul>
            {paginas.map((pagina) => {
            return(
          <li key={pagina}>
            <a
              href="#"
              className={verificarPaginaAtiva(pagina)}
              onClick={() => setPaginaAtiva(pagina)}
            >
              {pagina}
            </a>
          </li>
          )})}
        </ul>
      </nav>
    </div>
  );
}
