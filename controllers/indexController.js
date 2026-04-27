const indexController = {
    mostrarHome: (req, res)=>{
        res.render("index", {
            titulo: "Bienvenidos "
        })
    }

}

module.exports = indexController; 