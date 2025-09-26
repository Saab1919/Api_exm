import ServicioRepository from "../../infraestructura/repositories/ServicioRepository.js";

class ServicioUseCases {
  async crearServicio(servicioData) {
    const ultimoConsecutivo = await ServicioRepository.obtenerUltimoConsecutivo();
    servicioData.consecutivoServicio = ultimoConsecutivo + 1;
    return await ServicioRepository.crear(servicioData);
  }

  async obtenerServicios() {
    return await ServicioRepository.obtenerTodos();
  }

  async obtenerServicioPorId(id) {
    return await ServicioRepository.obtenerPorId(id);
  }

  async actualizarServicio(id, servicioData) {
    return await ServicioRepository.actualizar(id, servicioData);
  }

  async eliminarServicio(id) {
    return await ServicioRepository.eliminar(id);
  }
}

export default new ServicioUseCases();