import { useState } from "react";
import "./MenuLateral.css";

export default function MenuLateral({ setMenuAberto, menuAberto }) {
  const paginas = ["receitas", "despesas", "lancamentos", "configuracoes"];

  const [paginaAtiva, setPaginaAtiva] = useState("receitas");

  function verificarPaginaAtiva(pagina) {
    return paginaAtiva === pagina ? `${pagina} ativo` : pagina;
  }
  return (
    <div
      id="menu-principal"
      className={menuAberto ? "menu-lateral ativo" : "menu-lateral"}
    >
      <nav className="menu-L">
        <ul>
          {paginas.map((pagina) => {
            return (
              <li key={pagina}>
                <a
                  href="#"
                  className={verificarPaginaAtiva(pagina)}
                  onClick={() => {
                    setPaginaAtiva(pagina);
                    setMenuAberto(false);
                  }}
                >
                  {pagina}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <button
        type="button"
        className="menu-fechar"
        onClick={() => setMenuAberto(false)}
      >
        Fechar
      </button>
    </div>
  );
}
