import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true, // (ya no es necesario en mongoose 7+)
    });
    console.log("✅ Conectado a MongoDB");
  } catch (err) {
    console.error("❌ Error MongoDB:", err.message);
    process.exit(1); // salir si no conecta
  }
};

export default connectDB;
