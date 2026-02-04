const formularioLogin = (req,res) => {
  res.render('Auth/Login',{
    pagina: 'iniciar Sesion'
  })  
}

const formularioRegistro = (req,res) => {
  res.render('Auth/Registro',{
    pagina:'Crear Cuenta'

  })
}

const formularioOlvidePassword = (req,res) => {
  res.render('Auth/Olvide-password', {
    pagina: 'Recuperar Tu Acceso A Bienes Raices'
  })
}

// Se le llama a esta forma de exportar "export Nombrado" porque seran varias funciones que se exportaran desde el "Controllers Usuario"
export {
  formularioLogin,
  formularioRegistro,
  formularioOlvidePassword
}
