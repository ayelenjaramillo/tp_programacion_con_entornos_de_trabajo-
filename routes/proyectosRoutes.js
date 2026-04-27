const express = require("express");
const proyectoController = require("../controllers/proyectoController");
const router = express.Router(); 

router.get("/", proyectoController.mostrarProyectos);
router.get("/detalle/:id", proyectoController.mostrarDetale);
router.get("/nuevo", proyectoController.mostrarFormCarga);
router.post("/nuevo", proyectoController.cargarNuevoProyecto) ;
router.get("/editar/:id", proyectoController.mostrarFormEditar); 
router.put("/editar/:id", proyectoController.editarProyecto); 
router.delete("/:id", proyectoController.eliminarLogico); 

module.exports = router; 