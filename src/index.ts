import { Consulta } from "./interfaces/consulta";
import { Medico } from "./interfaces/medico";
import { Especialidade } from "./types/especialidade";
import { Paciente } from "./types/paciente";
import { StatusConsulta } from "./types/statusConsulta";

const cardiologia: Especialidade = {
    id: 1,
    nome: "Cardiologia"
};

const medico1: Medico = {
    id: 1,
    nome: "Dr Vampeta",
    crm: "CRM12345",
    especialidade: cardiologia,
    ativo: true
};

const paciente1: Paciente = {
    id: 1,
    nome: "Capetinha",
    cpf: "123.456.789-00",
    email: "capetinha@email.com"
};


function criarConsulta(
    id: number,
    medico: Medico,
    paciente: Paciente,
    data: Date,
    valor: number
): Consulta {
    return {
        id,
        medico,
        paciente,
        data,
        valor,
        status: "agendada"
    };
}

function confirmarConsulta(consulta: Consulta): Consulta {
    return {
        ...consulta,
        status: "confirmada"
    };
}

function cancelarConsulta(consulta: Consulta): Consulta | null {
    if (consulta.status === "realizada") {
        return null;
    }
    return {
        ...consulta,
        status: "cancelada"
    };
}

function exibirConsulta(consulta: Consulta): string {
    const valorFormatado = consulta.valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
    return `
Consulta #${consulta.id}
Médico: ${consulta.medico.nome}
Paciente: ${consulta.paciente.nome}
Especialidade: ${consulta.medico.especialidade.nome}
Data: ${consulta.data.toLocaleDateString("pt-BR")}
Valor: ${valorFormatado}
Status: ${consulta.status}
`;
}

const consulta1 = criarConsulta(
    1,
    medico1,
    paciente1,
    new Date(),
    350
);

const consultaConfirmada = confirmarConsulta(consulta1);
console.log("CONSULTA CONFIRMADA");
console.log(exibirConsulta(consultaConfirmada));


function listarConsultaPorStatus(
    consultas: Consulta[],
    status: StatusConsulta
): Consulta[] {
    return consultas.filter((consulta) => consulta.status === status);
}

function listarConsultasFuturas(
    consultas: Consulta[]
): Consulta[] {
    const agora = new Date();

    return consultas.filter((consulta) => consulta.data > agora);
}