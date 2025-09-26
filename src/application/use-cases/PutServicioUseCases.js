import ServicioRepository from "../../infraestructura/repositories/ServicioRepository.js";

class PutServicioUseCases {
  async actualizarServicio(id, servicioData) {
    return await ServicioRepository.actualizar(id, servicioData);
  }
}

export default new PutServicioUseCases();