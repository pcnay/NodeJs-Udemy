// const express = require("express") CommonJS

// Lo que se utiliza actualmente.
import express from 'express'

// Se llama el archivo "usuarioRoutes.js" que se crea en otra carpeta, pero se llama "usurioRoutes"
import usuarioRoutes from './Routes/usuarioRoutes.js'

// Importando la base de datos
import db from './Config/Db.js'


// Crear la app
const app = express()

// Habilitar lectura de datos de formularios.
app.use(express.urlencoded({extended:true}))

// Conectando a la Base De Datos
try 
{
  // Para autenticar en la base de datos.
  await db.authenticate();
  db.sync() // Para crear las tablas en el base de datos
  console.log("Conexion Correcta a la Base De Dato")
}
catch (error)
{
  console.log(error) 
}


// Habilitar "Pug"
app.set('view engine','pug') // Para asignar configuracion
app.set('views','./Views')

// Se define la carpeta publica donde se guardaran los archivos
// Se le indica a "express" que buscara en esta carpeta los archivos estaticos.
app.use(express.static('Public'))


// Al objeto "app" se le tiene que agregar las rutas que se definieron en otro archivo.
// Cuando se visita la ruta principal "/" se ejecuta la funcion "usuarioRoutes"
//app.use('/Auth',usuarioRoutes)  // Es un ruta ampliada
app.get('/Auth/Login',usuarioRoutes)
app.get('/Auth/Registro',usuarioRoutes)
app.post('/Auth/Registrar',usuarioRoutes)
app.get('/Auth/Olvide-password',usuarioRoutes)
//app.get('/Login',usuarioRoutes)
app.get('/Nosotros',usuarioRoutes) // Es una ruta exacta.

app.post('/',usuarioRoutes) // Para guardar informacion desde los formularios.




// Routing 
// Este es un middleware que se utiliza en "express".
// Cada linea es un "middleware"
//app.use('/',usuarioRoutes) // tomaria cualquier nombre de ruta, solo es iniciar con "/"



//Definir un puerto y arrancar el proyecto.
const port = 3033
app.listen(port, () => {
  console.log (`El Servidor esta funcionando en el puerto ${port} `)
})
