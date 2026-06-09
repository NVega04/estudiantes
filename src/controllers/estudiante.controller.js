import { Get_Estudiantes, Buscar_Estudiantes, Filtrar_Estudiantes, Calcular_Promedio_General, Add_Estudiante, Buscar_Estudiantes_id, Buscar_Estudiantes_Carrera } from "../services/estudiantes.service.js";

export const listar_estudiantes = (req, res) => {
    const consulta = Get_Estudiantes();

    res.json(consulta);
};

export const buscar_estudiantes = (req, res) => {

    const { nombre } = req.params;

    if (nombre != "" || nombre != undefined) {
        const consulta = Buscar_Estudiantes(nombre);

        res.status(200).json({
            mensaje: "Ok",
            data: consulta
        });
    }
    else {
        return res.status(400).json({
            mensaje: "parametros incorrectos"
        });
    }
};

export const registrar_estudiante = (req, res) => {
    const { nombre, carrera, semestre, promedio, email } = req.body;

    if (!nombre || !carrera || semestre == null || semestre <= 0 || promedio == null || promedio < 0 || !email) {
        return res.status(400).json({ mensaje: "Datos inválidos" });
    }

    const nuevo = Add_Estudiante({ nombre, carrera, semestre, promedio, email });

    res.status(201).json({
        mensaje: "Estudiante registrado exitosamente",
        data: nuevo
    });
};

export const buscar_estudiante_por_id = (req, res) => {
    const { id } = req.params;

    if (!id || isNaN(id)) {
        return res.status(400).json({ mensaje: "parametros incorrectos" });
    }

    const consulta = Buscar_Estudiantes_id(Number(id));

    if (!consulta) {
        return res.status(404).json({ mensaje: "Estudiante no encontrado" });
    }

    res.status(200).json(consulta);
};

export const buscar_estudiantes_por_carrera = (req, res) => {
    const { carrera } = req.params;

    if (!carrera || carrera.trim() == "") {
        return res.status(400).json({ mensaje: "parametros incorrectos" });
    }

    const consulta = Buscar_Estudiantes_Carrera(carrera);

    res.status(200).json(consulta);
};
