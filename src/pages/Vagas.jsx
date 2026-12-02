import ColunaVagas from "../components/ColunaVagas.jsx";
import { useVeiculos } from "../hooks/useVeiculos.js";
import { listarVagasDisponiveis, separarEmColunas } from "../services/vagaService.js";

function Vagas() {
    const { vagasOcupadas } = useVeiculos();
    const colunas = separarEmColunas(listarVagasDisponiveis(vagasOcupadas));

    return (
        <div className="container">
            <h1>Vagas Disponíveis</h1>

            <div className="vagas">
                {colunas.map((vagas, indice) => (
                    <ColunaVagas key={indice} vagas={vagas} />
                ))}
            </div>
        </div>
    );
}

export default Vagas;
