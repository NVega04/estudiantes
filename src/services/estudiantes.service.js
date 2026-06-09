import { bd_estudiantes } from "../data/estudiantes.data.js";

let mitbl = bd_estudiantes[0].estudiantes;

export const Get_Estudiantes = () => {
    return mitbl;
};

export const Buscar_Estudiantes = (p_nombre) => {
    return mitbl.find(x => x.nombre.toUpperCase() == p_nombre.toUpperCase());
};

export const Buscar_Estudiantes_id = (p_id) => {
    return mitbl.find(x => x.id == p_id);
};

export const Filtrar_Estudiantes = (p_promedio, p_condicion) => {
    if (p_condicion == 'Mayor')
        return mitbl.filter(x => x.promedio > p_promedio);
    else
        return mitbl.filter(x => x.promedio < p_promedio);
};

export const Buscar_Estudiantes_Carrera = (p_carrera) => {
    return mitbl.filter(x => x.carrera.toUpperCase() == p_carrera.toUpperCase());
};

export const Add_Estudiante = (estudiante) => {
    const newId = mitbl.length > 0 ? Math.max(...mitbl.map(e => e.id)) + 1 : 1;
    const nuevo = { id: newId, ...estudiante };
    mitbl.push(nuevo);
    return nuevo;
};

export const Calcular_Promedio_General = () => {
    if (mitbl.length === 0) return 0;
    const suma = mitbl.reduce((acc, e) => acc + e.promedio, 0);
    return suma / mitbl.length;
};
