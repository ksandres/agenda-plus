import mongoose from "mongoose";

const DevTokenSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  isDev: { type: Boolean, default: true },
  activo: { type: Boolean, default: true },
  descripcion: { type: String }
}, {
  timestamps: true
});

export default mongoose.model("DevToken", DevTokenSchema);
