import { DataTypes } from 'sequelize'
import  bcrypt from 'bcrypt'

import db from '../Config/Db.js'

// Definiendo la tabla.
const Usuario = db.define('t_usuarios',{
  // Definiendo los campos de la tabla.
  // se debe teclear las intrucciones como esta en los objetos, no colocar "," de mas ya que muestra error en pantalla, y no graba la informacion
  nombre:{
    type:DataTypes.STRING,
    allowNull:false
  },
  email:{
    type:DataTypes.STRING,
    allowNull:false
  },
  password:{
    type:DataTypes.STRING,
    allowNull:false
  },
  token:{
    type:DataTypes.STRING  
  },
  confirmado:DataTypes.BOOLEAN
},{
  hooks:{
    beforeCreate:async function(usuario) {
      const salt = await bcrypt.genSalt(10) // Genera 10 ronda para el encriptado
      usuario.password = await bcrypt.hash(usuario.password,salt) // Hashea Password
    }
  }
})

export default Usuario