const express = require("express");  
const { fstat } = require("fs");      
const app = express();              
const PORT = 8081;                   
const fs = require("fs");            

app.use(express.json());              

app.post("/soma", (req, res) => {
    try {
        const { numeros } = req.body; 
        
        const numUm = numeros.filter(
            (num) => typeof num === "number" && isNaN(numeros)
        );


        //Verifica se número é valido
        if (numeros == "") {
            return res.status(400).json({ Erro: "Insira um valor)" });
        }

        //Soma
        let soma = 0;
        soma = numUm.reduce
        ((numUm, numDois) => {
            return numUm + numDois; 
        });

        //Retorna em JSON
        res.status(201).json({ soma });

    } catch (error) {
        console.error("Erro", error);
        res.status(500).send("Erro interno no servidor"); 
    }
});


app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`);
});