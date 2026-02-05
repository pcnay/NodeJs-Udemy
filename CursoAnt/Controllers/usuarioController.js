import { check, validationResult } from 'express-validator'
import Usuario from '../Models/Usuario.js'
import { generarId } from '../Helpers/Tokens.js'

// Check = Revisa por un campo en especifico 
//ValidationResult = Guarda el resultado de la validacion. 

const formularioLogin = (req,res) => {
  res.render ('Auth/Login',{
    pagina:'Iniciar Sesion'
  })
}

const formularioRegistro =(req,res) => {
  res.render('Auth/Registro',{
    // Pasando parametros a la Vista.
    pagina:'Crear Cuenta'
  })
}

// Se pasa a Funcion Asincrona porque se accesa a base de datos (es ms lento)
const Registrar = async (req,res) => {

  //************************************************** */
  // Seccion para validar antes de que se cree el usuario 
  //************************************************** */
  // Se agrega "await" porque se necesita estperar a que se termine de ejecutar
  // notEmpty() = Funcion que valida que no este vacio
  //.run(req) = Ejecuta la funcion con el parametro "req"(Es el formulario, solo selecciona "nombre")
  await check('nombre').notEmpty().withMessage("El Nombre No Puede Estar Vacio").run(req)
  
  // Para deshabilitar la validacion de HTML5, en “registro.pug” se coloca “novalidate” despues de “action” 
  await check('email').isEmail().withMessage("No Es Email Correcto").run(req)

  await check('password').isLength({ min:6 }).withMessage("El Password debe ser al menos 6 caracteres").run(req)
  // Con esta modificcion : equals(req.body.password) ; funciona para validar los password
  await check('repetir_password').equals(req.body.password).withMessage("Los Password Debe Ser Iguales").run(req)
  
  //await check('repetir_password').equals('password').withMessage("Los Password Debe Ser Iguales").run(req)

  // Guarda todas las validaciones de cada uno de los campos.
  let resultado = validationResult(req)

  // Verificar que el "resultado" NO este vacio.
  if (!resultado.isEmpty())
  {
    // Errores
    return  res.render('Auth/Registro',{
      // Pasando parametros a la Vista.
      pagina:'Crear Cuenta',
      errores:resultado.array(), // Se pasan a la vista "registro"
      usuario : {   // Asignando el valor al campo del formulario.
        nombre:req.body.nombre,  //El nombre desde el "req"(formulario cuando se teclea)
        email:req.body.email
      }
    })
  }

  // Verifica si no existe el correo electronico del usuario.
  const existeUsuario = await Usuario.findOne({ where : { email: req.body.email }})

  if (existeUsuario)
  {
    return  res.render('Auth/Registro',{
      // Pasando parametros a la Vista.
      pagina:'Crear Cuenta',
      errores:[{msg: 'El Usuario Ya Esta Registrado'}], // Se pasan a la vista "registro"
      usuario : {   // Asignando el valor al campo del formulario.
        nombre:req.body.nombre,  //El nombre desde el "req"(formulario cuando se teclea)
        email:req.body.email
      }
    })
  }
  //console.log(existeUsuario)
  //return


  // req.body = En Express() se utiliza para leer informacion del formulario.
  // console.log(req.body)
  // "await" = Para que haga pausa avanza hasta que termine la ejecucion.

  const { nombre,email,password } = req.body
  
  const usuario = await Usuario.create({
    nombre,
    email,
    password,
    token:generarId()
  })
  // No se pasan los campos de : "Confirmado", "token", porque no se valida 
   res.json(usuario)
  }

const formularioOlvidePassword =(req,res) => {
  res.render('Auth/Olvide-password',{
    // Pasando parametros a la Vista.
    pagina:'Olvide Password'
  })
}


// "export" nombrado
export {
  formularioLogin,
  formularioRegistro,
  Registrar,
  formularioOlvidePassword
}