const TOTAL_VAGAS = 30;
const VAGAS_POR_COLUNA = 10;

const VAGAS = Array.from({ length: TOTAL_VAGAS }, (_, indice) => indice + 1);

export function listarVagasDisponiveis(vagasOcupadas) {
    return VAGAS.filter((vaga) => !vagasOcupadas.includes(vaga));
}

export function separarEmColunas(vagas) {
    const colunas = [];

    for (let inicio = 1; inicio <= TOTAL_VAGAS; inicio += VAGAS_POR_COLUNA) {
        const fim = inicio + VAGAS_POR_COLUNA;
        colunas.push(vagas.filter((vaga) => vaga >= inicio && vaga < fim));
    }

    return colunas;
}
