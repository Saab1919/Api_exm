import ServicioRepository from "../../infraestructura/repositories/ServicioRepository.js";

class GetServicioUseCases {
  async obtenerServicios() {
    return await ServicioRepository.obtenerTodos();
  }

  async obtenerServicioPorId(id) {
    return await ServicioRepository.obtenerPorId(id);
  }
}

export default new GetServicioUseCases();