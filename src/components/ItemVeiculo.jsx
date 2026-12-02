import { formatarData, formatarVaga } from "../utils/formatadores.js";

function ItemVeiculo({ veiculo, onRemover }) {
    return (
        <li className="item-veiculo">
            <div>
                <strong>{veiculo.modelo} ({veiculo.placa})</strong> - {veiculo.cor}
                <br />
                <span>
                    Vaga {formatarVaga(veiculo.vaga)} | Proprietário: {veiculo.nome} | Apto: {veiculo.numeroApto} - Bloco {veiculo.bloco}
                </span>
                <br />
                <span>Entrada: {formatarData(veiculo.entrada)}</span>
            </div>
            <button type="button" className="btn-remover" onClick={() => onRemover(veiculo.id)}>
                Remover
            </button>
        </li>
    );
}

export default ItemVeiculo;
