import mongoose from "mongoose";

const servicioSchema = new mongoose.Schema({
  cliente: {
    type: String,
    required: true,
    trim: true
  },
  direccion: {
    type: String,
    required: true,
    trim: true
  },
  valorServicio: {
    type: Number,
    required: true,
    min: 0
  },
  consecutivoServicio: {
    type: Number,
    required: true,
    unique: true
  }
});

export default mongoose.model("Servicio", servicioSchema, "services");