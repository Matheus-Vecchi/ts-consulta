import { Medico } from "./interfaces/medico";
import { Especialidade } from "./types/especialidade";
import { Paciente } from "./types/paciente";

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