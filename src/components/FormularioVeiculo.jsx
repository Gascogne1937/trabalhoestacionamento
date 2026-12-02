import { useState } from "react";
import { formatarVaga } from "../utils/formatadores.js";
import CampoTexto from "./CampoTexto.jsx";

const formularioVazio = {
    nome: "",
    numeroApto: "",
    bloco: "",
    telefone: "",
    placa: "",
    modelo: "",
    tipo: "",
    cor: "",
    vaga: "",
    entrada: "",
};

function FormularioVeiculo({ vagasDisponiveis, vagaInicial, onSalvar }) {
    const [formulario, setFormulario] = useState({ ...formularioVazio, vaga: vagaInicial });

    function handleChange(event) {
        const { name, value } = event.target;
        setFormulario({ ...formulario, [name]: value });
    }

    function handleSubmit(event) {
        event.preventDefault();

        onSalvar({
            ...formulario,
            id: Date.now(),
            placa: formulario.placa.toUpperCase(),
            vaga: Number(formulario.vaga),
        });

        setFormulario(formularioVazio);
    }

    return (
        <form onSubmit={handleSubmit}>
            <CampoTexto
                label="Nome do Proprietário:"
                name="nome"
                value={formulario.nome}
                onChange={handleChange}
                placeholder="Ex: João Silva"
            />

            <CampoTexto
                label="Número do Apartamento:"
                name="numeroApto"
                value={formulario.numeroApto}
                onChange={handleChange}
                placeholder="Ex: 102"
            />

            <CampoTexto
                label="Bloco do Apartamento:"
                name="bloco"
                value={formulario.bloco}
                onChange={handleChange}
                placeholder="Ex: B"
            />

            <CampoTexto
                label="Telefone de Contato:"
                name="telefone"
                type="tel"
                value={formulario.telefone}
                onChange={handleChange}
                placeholder="Ex: (48) 99999-9999"
            />

            <CampoTexto
                label="Placa do Veículo:"
                name="placa"
                value={formulario.placa}
                onChange={handleChange}
                placeholder="Ex: ABC1D23"
            />

            <CampoTexto
                label="Marca / Modelo:"
                name="modelo"
                value={formulario.modelo}
                onChange={handleChange}
                placeholder="Ex: Toyota Corolla"
            />

            <div className="form-group">
                <label htmlFor="tipo">Tipo de Veículo:</label>
                <select id="tipo" name="tipo" value={formulario.tipo} onChange={handleChange} required>
                    <option value="" disabled>Selecione uma opção</option>
                    <option value="carro">Carro</option>
                    <option value="moto">Moto</option>
                    <option value="caminhonete">Caminhonete / SUV</option>
                    <option value="outro">Outro</option>
                </select>
            </div>

            <CampoTexto
                label="Cor:"
                name="cor"
                value={formulario.cor}
                onChange={handleChange}
                placeholder="Ex: Preto"
            />

            <div className="form-group">
                <label htmlFor="vaga">Vaga de Estacionamento:</label>
                <select id="vaga" name="vaga" value={formulario.vaga} onChange={handleChange} required>
                    <option value="" disabled>Selecione uma vaga</option>
                    {vagasDisponiveis.map((vaga) => (
                        <option key={vaga} value={vaga}>
                            Vaga {formatarVaga(vaga)}
                        </option>
                    ))}
                </select>
            </div>

            <CampoTexto
                label="Horário de Entrada:"
                name="entrada"
                type="datetime-local"
                value={formulario.entrada}
                onChange={handleChange}
            />

            <button type="submit" className="btn-enviar">Registrar Entrada</button>
        </form>
    );
}

export default FormularioVeiculo;
