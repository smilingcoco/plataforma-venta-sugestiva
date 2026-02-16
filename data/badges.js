// Badges system data
const BADGES_DATA = [
    {
        id: 'estudiante',
        name: 'Estudiante',
        icon: '🎓',
        description: 'Completar primera lección',
        requirement: 'Complete su primera lección',
        unlocked: false
    },
    {
        id: 'lector',
        name: 'Lector Ávido',
        icon: '📚',
        description: 'Completar todos los módulos',
        requirement: 'Complete todas las lecciones disponibles',
        unlocked: false
    },
    {
        id: 'practicante',
        name: 'Practicante',
        icon: '🎯',
        description: 'Completar 10 ejercicios',
        requirement: 'Complete 10 ejercicios diferentes',
        unlocked: false
    },
    {
        id: 'maestro',
        name: 'Maestro',
        icon: '🏆',
        description: 'Obtener certificación nivel 3',
        requirement: 'Alcance el nivel de Experto',
        unlocked: false
    },
    {
        id: 'perfeccionista',
        name: 'Perfeccionista',
        icon: '⭐',
        description: '100% en todos los quizzes',
        requirement: 'Obtenga puntuación perfecta en todos los quizzes',
        unlocked: false
    },
    {
        id: 'racha',
        name: 'Racha de Fuego',
        icon: '🔥',
        description: '7 días consecutivos',
        requirement: 'Practique 7 días seguidos',
        unlocked: false
    },
    {
        id: 'rapido',
        name: 'Aprendiz Rápido',
        icon: '⚡',
        description: 'Completar módulo en 1 día',
        requirement: 'Complete un módulo completo en un día',
        unlocked: false
    },
    {
        id: 'experto',
        name: 'Experto en Frases',
        icon: '💬',
        description: 'Dominar 50 frases',
        requirement: 'Practique 50 frases diferentes',
        unlocked: false
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BADGES_DATA;
}
