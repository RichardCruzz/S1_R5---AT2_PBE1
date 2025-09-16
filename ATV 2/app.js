const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/alunos", (req, res) => {
  const { nome, nota1, nota2, nota3, nota4 } = req.body;

  if (nome || nota1  || nota2  || nota3  || nota4) {
    return res.status(400).json({ error: "Envie o nome e todas as notas corretamente." });
  }

  //Garantir que todos os valores serão numéricos
  const notas = {nota1, nota2, nota3, nota4};
  const numeros = notas.every

  if (numeros) {
    return res.status(400).json({ error: "Insira valores numéricos." });
  }

  //Calcula soma e média
  const soma = nota1 + nota2 + nota3 + nota4;
  const media = soma / notas.length;

  //Define a situação do aluno (a)
  const situacao = media >= 6 ? "APROVADO" : "REPROVADO";

  res.json({nome, notas, media: media.toFixed(2), situacao});
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
