import "./Header.css";

export default function Header() {
  return (
    <header>
      <div className="container">
        <h1>Meu Controle Financeiro</h1>
        <p className="descricao">Organize suas finanças</p>
      </div>
      <div className="perfil">
        <div className="iconePerfil">U</div>
        <div className="informacoesUsuario">
          <span className="nomeUsuario">Usuário</span>
          <span className="descricaoUsuario">Minha conta</span>
        </div>
        <span className="setaPerfil">⌄</span>
      </div>
    </header>
  );
}
