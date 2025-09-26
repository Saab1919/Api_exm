import ServicioRepository from "../../infraestructura/repositories/ServicioRepository.js";

class DeleteServicioUseCases {
  async eliminarServicio(id) {
    return await ServicioRepository.eliminar(id);
  }
}

export default new DeleteServicioUseCases();