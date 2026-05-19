const express = require("express");
const router = express.Router();


router.get("/", (req, res) => {
    res.render("pages/index",{"resultado":null, "valores":{"dia":""}});
})

router.post("/classificar", (req, res) => {
    
    let dia = parseInt(req.body.dia);
    let categoria = "Valor inválido";

    if (dia == 1 ) {
         categoria = "Domingo";
    } else if (dia == 2) {
         categoria = "Segunda-feira";
    } else if (dia == 3) {
         categoria = "Terça-feira";
    } else if (dia == 4) {
         categoria = "Quarta-feira";
    } else if (dia == 5) {
         categoria = "Quinta-feira";
    } else if (dia == 6) {
         categoria = "Sexta-feira";
    } else if (dia == 7) {
         categoria = "Sábado";
    }

     let objJson = {"categoria":categoria}
     res.render("pages/index", {"resultado":objJson, "valores":{"dia":req.body.dia}})

})

module.exports = router;