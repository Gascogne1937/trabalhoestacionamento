export function formatarVaga(numero) {
    return String(numero).padStart(2, "0");
}

export function formatarData(data) {
    return new Date(data).toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    });
}
