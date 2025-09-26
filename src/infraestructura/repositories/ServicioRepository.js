import Servicio from "../../domain/models/Servicio.js";

class ServicioRepository {
  async crear(servicioData) {
    return await Servicio.create(servicioData);
  }

  async obtenerTodos() {
    return await Servicio.find();
  }

  async obtenerPorId(id) {
    return await Servicio.findById(id);
  }

  async actualizar(id, servicioData) {
    return await Servicio.findByIdAndUpdate(id, servicioData, { new: true });
  }

  async eliminar(id) {
    return await Servicio.findByIdAndDelete(id);
  }

  async obtenerUltimoConsecutivo() {
    const ultimoServicio = await Servicio.findOne().sort({ consecutivoServicio: -1 });
    return ultimoServicio ? ultimoServicio.consecutivoServicio : 0;
  }
}

export default new ServicioRepository();