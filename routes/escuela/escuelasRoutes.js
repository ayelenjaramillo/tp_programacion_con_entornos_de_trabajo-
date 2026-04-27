const express = require("express");
const escuelasController = require("../../controllers/escuelas/escuelasController")
const router = express.Router();

router.get("/", escuelasController.mostrarEscuelas);
router.get("/detalle/:id", escuelasController.detalleEscuela);
router.get("/nuevo", escuelasController.mostrarFormCarga);
router.post("/nuevo", escuelasController.cargaNuevaEscuela);
router.get("/editar/:id", escuelasController.mostrarFormEdit);
router.put("/editar/:id", escuelasController.editarEscuela);
router.delete("/:id", escuelasController.eliminar)

module.exports=router;