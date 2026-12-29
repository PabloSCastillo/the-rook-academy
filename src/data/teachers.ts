/**
 * Profesores de The Rook English.
 * Para sumar un profesor nuevo, agregar un objeto a la lista: la sección se adapta sola.
 *
 * Foto que hay que pedirle a cada profesor:
 *  - Retrato de frente o 3/4, de los hombros para arriba, con la cara centrada
 *    (se muestra recortada en un círculo).
 *  - Fondo liso y claro, buena luz natural, sin filtros.
 *  - Cuadrada, mínimo 600×600 px (proporción 1:1).
 * Guardarla optimizada (WebP, < 60 KB) en public/teachers/nombre-apellido.webp
 * y poner la ruta en `photo`. Mientras `photo` no esté, se muestra un espacio reservado.
 *
 * Presentación (`bio`): 2 o 3 oraciones, máximo ~300 caracteres, en primera o tercera persona.
 * Qué contar: experiencia, en qué se especializa y qué le aporta al alumno.
 */
export interface Teacher {
    id: string;
    name: string;
    role: string;
    bio: string;
    specialties: string[];
    photo?: string;
}

// TODO: reemplazar con los datos reales de cada profesor.
export const teachers: Teacher[] = [
    {
        id: 'profesor-1',
        name: 'Nombre del profesor 1',
        role: 'Profesor/a de Inglés',
        bio: 'Presentación breve pendiente: experiencia, especialidad y qué le aporta a sus alumnos.',
        specialties: ['Especialidad'],
    },
    {
        id: 'profesor-2',
        name: 'Nombre del profesor 2',
        role: 'Profesor/a de Inglés',
        bio: 'Presentación breve pendiente: experiencia, especialidad y qué le aporta a sus alumnos.',
        specialties: ['Especialidad'],
    },
    {
        id: 'profesor-3',
        name: 'Nombre del profesor 3',
        role: 'Profesor/a de Inglés',
        bio: 'Presentación breve pendiente: experiencia, especialidad y qué le aporta a sus alumnos.',
        specialties: ['Especialidad'],
    },
    {
        id: 'profesor-4',
        name: 'Nombre del profesor 4',
        role: 'Profesor/a de Inglés',
        bio: 'Presentación breve pendiente: experiencia, especialidad y qué le aporta a sus alumnos.',
        specialties: ['Especialidad'],
    },
];
