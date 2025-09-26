import ServicioRepository from "../../infraestructura/repositories/ServicioRepository.js";

class PostServicioUseCases {
  async crearServicio(servicioData) {
    const ultimoConsecutivo = await ServicioRepository.obtenerUltimoConsecutivo();
    servicioData.consecutivoServicio = ultimoConsecutivo + 1;
    return await ServicioRepository.crear(servicioData);
  }
}

export default new PostServicioUseCases();