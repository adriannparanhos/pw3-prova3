import alunos from "../data/alunosData.js";

class AlunoController {
    static listarAlunos(req, res) {
        return res.status(200).json(alunos);
    }

    static listarMedias(req, res) {
        const medias = alunos.map((aluno) => {
            const media = Number(((aluno.nota1 + aluno.nota2) / 2).toFixed(2));
            return {
                nome: aluno.nome,
                media
            };
        });

        return res.status(200).json(medias);
    }

    static listarAprovados(req, res) {
        const aprovados = alunos.map((aluno) => {
            const media = (aluno.nota1 + aluno.nota2) / 2;
            const status = media >= 6 ? "aprovado" : "reprovado";
            return {
                nome: aluno.nome,
                status
            };
        });

        return res.status(200).json(aprovados);
    }

    static listarAlunoPorId(req, res) {
        const id = Number(req.params.id);
        const aluno = alunos.find((a) => a.id === id);

        if (!aluno) {
            return res.status(404).json({ message: "Aluno não encontrado!" });
        }

        return res.status(200).json(aluno);
    }

    static cadastrarAluno(req, res) {
        const { id, nome, ra, nota1, nota2 } = req.body;

        if (
            nome === undefined ||
            ra === undefined ||
            nota1 === undefined ||
            nota2 === undefined
        ) {
            return res.status(400).json({
                message: "Os campos nome, ra, nota1 e nota2 são obrigatórios!"
            });
        }

        const alunoId =
            id !== undefined
                ? Number(id)
                : alunos.length > 0
                    ? Math.max(...alunos.map((a) => a.id)) + 1
                    : 1;

        if (!Number.isInteger(alunoId)) {
            return res.status(400).json({ message: "O campo id deve ser um número inteiro!" });
        }

        if (alunos.some((a) => a.id === alunoId)) {
            return res.status(409).json({ message: "Já existe um aluno cadastrado com esse ID!" });
        }

        const n1 = Number(nota1);
        const n2 = Number(nota2);

        if (Number.isNaN(n1) || Number.isNaN(n2)) {
            return res.status(400).json({ message: "As notas devem ser números válidos!" });
        }

        const novoAluno = {
            id: alunoId,
            nome: String(nome),
            ra: String(ra),
            nota1: n1,
            nota2: n2
        };

        alunos.push(novoAluno);

        return res.status(201).json({
            message: "Aluno cadastrado com sucesso!",
            aluno: novoAluno
        });
    }

    static atualizarAluno(req, res) {
        const id = Number(req.params.id);
        const index = alunos.findIndex((a) => a.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Aluno não encontrado!" });
        }

        const { nome, ra, nota1, nota2 } = req.body;

        if (nota1 !== undefined && Number.isNaN(Number(nota1))) {
            return res.status(400).json({ message: "nota1 deve ser um número válido!" });
        }

        if (nota2 !== undefined && Number.isNaN(Number(nota2))) {
            return res.status(400).json({ message: "nota2 deve ser um número válido!" });
        }

        alunos[index] = {
            ...alunos[index],
            nome: nome !== undefined ? String(nome) : alunos[index].nome,
            ra: ra !== undefined ? String(ra) : alunos[index].ra,
            nota1: nota1 !== undefined ? Number(nota1) : alunos[index].nota1,
            nota2: nota2 !== undefined ? Number(nota2) : alunos[index].nota2
        };

        return res.status(200).json({
            message: "Aluno atualizado com sucesso!",
            aluno: alunos[index]
        });
    }

    static excluirAluno(req, res) {
        const id = Number(req.params.id);
        const index = alunos.findIndex((a) => a.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Aluno não encontrado!" });
        }

        alunos.splice(index, 1);

        return res.status(200).json({ message: "Aluno excluído com sucesso!" });
    }
}

export default AlunoController;
