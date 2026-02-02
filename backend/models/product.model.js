import mongoose from "mongoose";

const productSchema = new mongoose.Schema( //Mi producto en mi base de datos debe tener estas 3 cosas: Estoy haciendo un esqueña
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, //Le dice a Mongoose: "Automáticamente, créame dos campos extra en cada producto: createdAt (cuándo se creó) y updatedAt (cuándo se modificó por última vez)".
  },
);

// Estas 2 lineas se ponen para poder usar este esquema en otros lados
const Product = mongoose.model("Product", productSchema);
export default Product;
