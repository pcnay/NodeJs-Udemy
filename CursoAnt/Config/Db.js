import Sequelize from 'sequelize'
import dotenv from 'dotenv'

// Leer el archivo donde se encuentra la variable de entorno, este archivo no se sube a Github, esta en la computadora donde se esta programando.
dotenv.config({path:'.env'})

// Creando la instancia 
// process.env = Son variables de Node que maneja internamente
const db = new Sequelize(process.env.BD_NOMBRE, process.env.BD_USER, process.env.BD_PASS,{
  host:process.env.BD_HOST,
  port: 3306,
  dialect:'mariadb',
  define: {
    timestamps:true // Agrega dos campos al final de la tabla, cuando fue Creado y Actualizado
  },
  pool: { // Configura el compotamiento para conexion nuevas o existentes 
    max:5,
    min:0,
    acquire:30000,
    idle:10000
  },
  operatorAliases:false
});

export default db;

