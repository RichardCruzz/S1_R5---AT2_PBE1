const express = require("express");
const app = express();
const PORT = 8081;


app.use(express.json());

app.post("/soma", (req, res) => {
  try {
    const { numeros } = req.body;

    if (numeros == "") {
      return res.status(400).json(
        { erro: "Insira um número válido" });
    }

    let soma = 0;

    soma = numeros.reduce((numTotal, numUm) => {

      if (isNaN(numUm)) { return res.status(400).json({ erro: "Não válido" });
      }
      return numTotal + numUm;
    });

    res.status(201).json({ soma });

  } catch (error) {
    console.error("Erro:", error);
    res.status(500).send("Erro interno no servidor");
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});