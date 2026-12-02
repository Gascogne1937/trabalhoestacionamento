import { useState } from "react";
import { listarVeiculos, removerVeiculo, salvarVeiculo } from "../services/veiculoService.js";

export function useVeiculos() {
    const [veiculos, setVeiculos] = useState(listarVeiculos);

    const vagasOcupadas = veiculos.map((veiculo) => veiculo.vaga);

    function salvar(veiculo) {
        setVeiculos(salvarVeiculo(veiculo));
    }

    function remover(id) {
        setVeiculos(removerVeiculo(id));
    }

    return { veiculos, vagasOcupadas, salvar, remover };
}
