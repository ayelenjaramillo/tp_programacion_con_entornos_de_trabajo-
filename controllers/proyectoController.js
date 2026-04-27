const proyectoModelo = require("../models/proyectoModelo");
const proyectoController = {
    mostrarProyectos:(req, res)=>{
        const proyectos = proyectoModelo.leer();
        const mostrables = proyectos.filter(p => p.mostrable !== false);
        res.render("proyectos/listaProyectos", {
            titulo: "Todos los proyectos del año", 
            proyectos: mostrables
        })
    }, 
    mostrarDetale: (req, res)=>{
        const proyectos = proyectoModelo.leer();
        const id = req.params.id; 

        const proyecto = proyectos.find(pr=> pr.id == id)

        res.render("proyectos/detalleProyecto", {
            titulo: proyecto.nombreProyecto,
            proyecto
        })
    }, 
    mostrarFormCarga:(req, res)=>{
        res.render("proyectos/formCarga", {
            titulo: "Carga un nuevo proyecto y sé parte de la Instancia Escolar"
        })
    }, 
    cargarNuevoProyecto: (req,res)=>{
        const proyectos = proyectoModelo.leer();
        const nuevo =     {
            id: Date.now(),
            nombreProyecto: req.body.nombreProyecto, 
            description: req.body.description,
            categoria: req.body.categoria, 
            mostrable: true  
        }
        proyectos.push(nuevo);
        proyectoModelo.escribir(proyectos); 
        res.redirect("/proyectos")
    }, 
    mostrarFormEditar: (req, res)=>{
        const proyectos = proyectoModelo.leer();
        const id = req.params.id;
        let proyecto =  proyectos.find(p => p.id == id)
        res.render("proyectos/formEditar", {
            titulo: "Edita tu proyecto", 
            proyecto         
        })
    }, 
    editarProyecto: (req, res) =>{
        const id = req.params.id;
        const proyectos = proyectoModelo.leer();
        proyecto = proyectos.map( p => 
        p.id == id ? {
            ...p, 
            nombreProyecto: req.body.nombreProyecto, 
            description: req.body.description,
            categoria: req.body.categoria
        } : p )
        proyectoModelo.escribir(proyecto); 
        res.redirect(`/proyectos/detalle/${id}`)
    }, 
    eliminarProyecto: (req, res)=>{
        let proyectos = proyectoModelo.leer(); //LET porque en el filter lo estoy sobreescribiendo por lo que tiene que dejarme
        proyectos = proyectos.filter(p => p.id != req.params.id);
        proyectoModelo.escribir(proyectos)
        res.redirect("/proyectos")
    }, 
    eliminarLogico: (req, res)=>{
        const id = req.params.id;
        let proyectos = proyectoModelo.leer(); 
        proyectos = proyectos.map(p=> {
            if(p.id == id){
                return{ ...p , mostrable:false};
            }
            return p
        });
        proyectoModelo.escribir(proyectos)
        res.redirect("/proyectos")
    }
}

module.exports = proyectoController; 


