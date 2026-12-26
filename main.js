class alunos {
    constructor(nome, nota) {
        this.nome = nome;
        this.nota = nota;
    }
};

const sala = [
    new alunos('Alex', 7),
    new alunos('Lucas', 6),
    new alunos('Brien', 8),
    new alunos('Leticia', 9),
    new alunos('Carol', 4),
    new alunos('Joice', 10),
    new alunos('Jessica', 2)
];

function checarNotas(sala) {
    return sala.filter(alunos => alunos.nota >= 6);
};

const alunosAprovados = checarNotas(sala);
console.log(alunosAprovados);