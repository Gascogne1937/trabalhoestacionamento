import { Link } from "react-router";
import { formatarVaga } from "../utils/formatadores.js";

function ColunaVagas({ vagas }) {
    return (
        <div className="coluna">
            <ol>
                {vagas.map((vaga) => (
                    <li key={vaga} value={vaga}>
                        Vaga {formatarVaga(vaga)}
                        <p>
                            <Link to={`/cadastro?vaga=${vaga}`} className="btn-cadastrar">
                                Cadastrar
                            </Link>
                        </p>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default ColunaVagas;
