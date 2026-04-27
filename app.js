const express = require("express");
const path = require("path");
const app = express(); 

const proyectosRoutes = require("./routes/proyectosRoutes");
const indexRoutes = require("./routes/indexRoutes");
const escuelasRoutes = require("./routes/escuela/escuelasRoutes")

const methodOverride = require("method-override")

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));

app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"))

app.use("/proyectos", proyectosRoutes);
app.use("/escuelas", escuelasRoutes)
app.use("/", indexRoutes); 

const PORT = 3000; 


app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`);
});