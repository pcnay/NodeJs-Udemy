import express from 'express'
// Se coloca el nombre de "formularioLogin" en el archivo "Controller/usuarioController.js"
import { formularioLogin,formularioRegistro,formularioOlvidePassword,Registrar } from '../Controllers/usuarioController.js'

const Router = express.Router() // Es el metodo de "Router" de "Express"
// Routing
// Por defecto se pasan los parametros "req", "res" (respuesta del servidor)
// Los metodos HTTP.
Router.get('/', function(req,res) {
  //res.send('Hola Mundo Desde Servidor Node ')
  res.json({ msg : 'Mensaje de texto en formato JSon, usando el *Express* '})
})

// Agregando el metodo HTTP "get"
Router.get('/Auth/Login',formularioLogin)
Router.get('/Auth/Registro',formularioRegistro)
Router.post('/Auth/Registrar',Registrar)
Router.get('/Auth/Olvide-password',formularioOlvidePassword)

/*
Router.get('/auth',(req,res) => {
  res.json({msg:'Autenticacion ...'})
})

// Para llamar a la ventana de Login (endpoint)
Router.get ('/Login',(req,res) => {
  res.render('Auth/Login') // Llama la ventana del "Template Pug"
})

Router.get('/nosotros', (req,res) => {
  res.send('Acerca de Nosotros ....')
})
*/

// Se exporta para que se pueda usar en otros archivos.
export default Router