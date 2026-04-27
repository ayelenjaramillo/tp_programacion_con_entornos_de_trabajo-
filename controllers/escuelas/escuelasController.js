const escuelaModelo = require("../../models/escuelaModelo");

const escuelasController = {
  mostrarEscuelas: (req, res) => {
    const escuelas = escuelaModelo.leer();
    const mostrable = escuelas.filter((e) => e.mostrable !== false);

    res.render("escuelas/listaEscuelas", {
      titulo: "Escuelas que participan del Programa",
      escuelas: mostrable,
    });
  },
  detalleEscuela: (req, res) => {
    const escuelas = escuelaModelo.leer();
    const id = req.params.id;

    const escuela = escuelas.find((e) => e.id == id);
    res.render("escuelas/detalleEscuela", {
      titulo: escuela.nombreEscuela,
      escuela,
    });
  },
  mostrarFormCarga: (req, res) => {
    res.render("escuelas/formCarga", {
      titulo: "Carga los datos de tu escuela y participa del Programa",
    });
  },
  cargaNuevaEscuela: (req, res)=>{
    const escuelas = escuelaModelo.leer();
    const nuevo = {
        id: Date.now(),
        nombreEscuela: req.body.nombreEscuela,
        numeroEscuela: req.body.numeroEscuela,
        localidad: req.body.localidad,
        region: req.body.region,
        directora: req.body.directora,
        mostrable: true
    }
    escuelas.push(nuevo);
    escuelaModelo.escribir(escuelas);
    res.redirect("/escuelas")
  },
  mostrarFormEdit:(req,res)=>{
    const id = req.params.id;
    const escuelas = escuelaModelo.leer();
    let escuela = escuelas.find(e =>e.id == id)
    res.render("escuelas/formEditar", {
        titulo: "Editá los datos de tu escuela",
        escuela
    })
  },
  editarEscuela: (req, res)=>{
    const id= req.params.id;
    const escuelas = escuelaModelo.leer();
    escuela = escuelas.map(e => e.id == id ? {
        ...e, 
        nombreEscuela: req.body.nombreEscuela,
        numeroEscuela: req.body.numeroEscuela,
        localidad: req.body.localidad,
        region: req.body.region,
        directora: req.body.directora,
    } : e )
    escuelaModelo.escribir(escuela);
    res.redirect(`/escuelas/detalle/${id}`)
  },
  eliminar: (req, res)=>{
    const id= req.params.id;
    let escuelas = escuelaModelo.leer();
    escuelas = escuelas.map(e=>{
        if(e.id == id){
            return {...e, mostrable:false}
        }
        return e
    })
    escuelaModelo.escribir(escuelas);
    res.redirect("/escuelas")
  }
};
module.exports = escuelasController;
