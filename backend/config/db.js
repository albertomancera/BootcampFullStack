import mongoose from "mongoose";

//Se utliza process ,porque es el objeto que representa a tu programa corriendo

export const connectDB = async () => {
  //async le dice a JavaScript q la funcion va a tardar un poco, que no se bloquee
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI); //Intenta establecer el puente
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); //Si la conexion falla, esta linea apaga el servidor, el num 1 significa error
  }
};
