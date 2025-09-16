const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/usuarios", (req, res) => {
    try {
        const { nome, senha, email } = req.body; 

        console.log(nome, email, senha);

        if (nome.length < 3) {
            return res.status(400).json({ message: `O nome deve conter no mínimo 3 caracteres.` });
        }

        if (senha.length < 4) {
            return res.status(400).json({ message: `A senha deve conter no mínimo 4 caracteres.` });
        }

        if (!email.includes("@")) {
            return res.status(400).json({ message: `O email inserido é inválido.` });
        }

        res.status(201).json({ message: `Olá ${nome} Seu email e senha são: ${email}, ${senha}` });
    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
