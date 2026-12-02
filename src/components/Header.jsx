import { NavLink } from "react-router";

function Header() {
    return (
        <header>
            <nav className="menu">
                <NavLink to="/" end>Vagas Disponíveis</NavLink>
                <NavLink to="/cadastro">Cadastro de Veículo</NavLink>
            </nav>
        </header>
    );
}

export default Header;
