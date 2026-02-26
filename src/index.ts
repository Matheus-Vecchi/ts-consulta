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

const consultas: Consulta[] = [
    {
        id: 1,
        medico: medico1,
        paciente: paciente1,
        data: new Date("2026-03-10"),
        valor: 300,
        status: "agendada"
    },
    {
        id: 2,
        medico: medico1,
        paciente: paciente1,
        data: new Date("2026-03-12"),
        valor: 250,
        status: "cancelada"
    },
    {
        id: 3,
        medico: medico1,
        paciente: paciente1,
        data: new Date("2026-02-01"),
        valor: 300,
        status: "realizada"
    }
];

function calcularFaturamento(
    consultas: Consulta[]
): number {
    return consultas
        .filter((consulta) => consulta.status === "realizada")
        .reduce((total, consulta) => total + consulta.valor, 0);
}

const consultaConfirmada1 = confirmarConsulta(consultas[0]);
console.log("CONSULTA 121 CONFIRMADA");
console.log(exibirConsulta(consultaConfirmada1));

const consultaCancelada = cancelarConsulta(consultas[1]);
console.log("=== CONSULTA CANCELADA ===");
console.log(consultaCancelada ? exibirConsulta(consultaCancelada) : "Não é possível cancelar consulta realizada");

const consultasRealizadas = listarConsultaPorStatus(consultas, "realizada");
console.log("=== CONSULTAS REALIZADAS ===");
consultasRealizadas.forEach((c) => console.log(exibirConsulta(c)));

const faturamento = calcularFaturamento(consultas);
console.log("=== FATURAMENTO ===");
console.log(faturamento.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));