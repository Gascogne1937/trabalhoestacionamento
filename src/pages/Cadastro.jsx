import { useSearchParams } from "react-router";
import FormularioVeiculo from "../components/FormularioVeiculo.jsx";
import ListaVeiculos from "../components/ListaVeiculos.jsx";
import { useVeiculos } from "../hooks/useVeiculos.js";
import { listarVagasDisponiveis } from "../services/vagaService.js";

function Cadastro() {
    const [searchParams] = useSearchParams();
    const { veiculos, vagasOcupadas, salvar, remover } = useVeiculos();

    const vagasDisponiveis = listarVagasDisponiveis(vagasOcupadas);
    const vagaEscolhida = Number(searchParams.get("vaga"));
    const vagaInicial = vagasDisponiveis.includes(vagaEscolhida) ? String(vagaEscolhida) : "";

    function handleSalvar(veiculo) {
        console.log(veiculo);
        salvar(veiculo);
        alert("Cadastro de vaga confirmado com sucesso!");
    }

    return (
        <>
            <h1>Cadastro de Veículo</h1>

            <div className="form-container">
                <FormularioVeiculo
                    key={vagaInicial}
                    vagasDisponiveis={vagasDisponiveis}
                    vagaInicial={vagaInicial}
                    onSalvar={handleSalvar}
                />

                <hr />

                <h2>Veículos Estacionados</h2>
                <ListaVeiculos veiculos={veiculos} onRemover={remover} />
            </div>
        </>
    );
}

export default Cadastro;
