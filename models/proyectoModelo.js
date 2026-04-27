const fs = require("fs");
const path = require("path")
const archivo = path.join(__dirname, "../data/proyectos.json");

function leer(){
    return JSON.parse(fs.readFileSync(archivo, "utf-8"))
}

function escribir(info){
    fs.writeFileSync(archivo, JSON.stringify(info, null, 4))
}

module.exports = {leer, escribir}