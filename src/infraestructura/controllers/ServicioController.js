import GetServicioUseCases from "../../application/use-cases/GetServicioUseCases.js";
import PostServicioUseCases from "../../application/use-cases/PostServicioUseCases.js";
import PutServicioUseCases from "../../application/use-cases/PutServicioUseCases.js";
import DeleteServicioUseCases from "../../application/use-cases/DeleteServicioUseCases.js";

class ServicioController {
  async crear(req, res) {
    try {
      const servicio = await PostServicioUseCases.crearServicio(req.body);
      res.status(201).json(servicio);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async obtenerTodos(req, res) {
    try {
      const servicios = await GetServicioUseCases.obtenerServicios();
      res.json(servicios);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async obtenerPorId(req, res) {
    try {
      const servicio = await GetServicioUseCases.obtenerServicioPorId(req.params.id);
      if (!servicio) {
        return res.status(404).json({ error: "Servicio no encontrado" });
      }
      res.json(servicio);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async actualizar(req, res) {
    try {
      const servicio = await PutServicioUseCases.actualizarServicio(req.params.id, req.body);
      if (!servicio) {
        return res.status(404).json({ error: "Servicio no encontrado" });
      }
      res.json(servicio);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async eliminar(req, res) {
    try {
      const servicio = await DeleteServicioUseCases.eliminarServicio(req.params.id);
      if (!servicio) {
        return res.status(404).json({ error: "Servicio no encontrado" });
      }
      res.json({ message: "Servicio eliminado correctamente" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new ServicioController();