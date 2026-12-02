const STORAGE_KEY = "vagas_estacionamento";

function gravarVeiculos(veiculos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(veiculos));
}

export function listarVeiculos() {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
}

export function salvarVeiculo(veiculo) {
    const veiculos = [...listarVeiculos(), veiculo];
    gravarVeiculos(veiculos);
    return veiculos;
}

export function removerVeiculo(id) {
    const veiculos = listarVeiculos().filter((veiculo) => veiculo.id !== id);
    gravarVeiculos(veiculos);
    return veiculos;
}
