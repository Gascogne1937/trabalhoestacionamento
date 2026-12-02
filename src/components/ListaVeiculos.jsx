import ItemVeiculo from "./ItemVeiculo.jsx";

function ListaVeiculos({ veiculos, onRemover }) {
    if (veiculos.length === 0) {
        return <p>Nenhum veículo cadastrado no momento.</p>;
    }

    return (
        <ul className="lista-veiculos">
            {veiculos.map((veiculo) => (
                <ItemVeiculo key={veiculo.id} veiculo={veiculo} onRemover={onRemover} />
            ))}
        </ul>
    );
}

export default ListaVeiculos;
