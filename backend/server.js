import express from "express";
import dotenv from "dotenv"; //Esta es la libreria que sabe leer el archivo .env
import { connectDB } from "./config/db.js"; // Importa la funcion

dotenv.config(); //Busca el archivo y abrelo

const app = express(); //Inicializa la aplicacion

//Uso GET cuando quiero que el servidor me muestre cosas
//Uso POST cuando quiero que el servidor cree cosas nuevas

//Define la dirección, la barra sola significa la pagina de inicio
app.post("/products", (req, res) => {
  //req, res son las 2 piezas claves para las coversaciones web, (peticion, respuesta)
  // res.send("Server is reaydy"); //Cuando alguien entre a la página de inicio , enviale este texto
});

console.log(process.env.MONGO_URI);

app.listen(5000, () => {
  connectDB(); //Justo que en el momento en el que el servidor empieza a escuchar en el puerto 5000, ejecuta la conexion
  console.log("El servidor se inicia en http://localhost:5000");
});

//rDyh3pwvDzCkk621
// MINUTO DEL VIDEO: 25:00
