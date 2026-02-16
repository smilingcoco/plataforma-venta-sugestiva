// Storage utility functions for managing user progress
const Storage = {
    // Build module totals dynamically from lessons data
    buildModuleProgressTemplate: function () {
        const template = {};
        Object.entries(LESSONS_DATA).forEach(([moduleId, module]) => {
            template[moduleId] = { completed: 0, total: module.lessons.length };
        });
        return template;
    },

    // Build lesson-to-module index
    buildLessonModuleMap: function () {
        const map = {};
        Object.entries(LESSONS_DATA).forEach(([moduleId, module]) => {
            module.lessons.forEach((lesson) => {
                map[lesson.id] = moduleId;
            });
        });
        return map;
    },

    // Ensure persisted progress matches current lessons catalog
    migrateProgress: function (progress) {
        const migrated = { ...progress };
        const template = this.buildModuleProgressTemplate();
        const lessonToModule = this.buildLessonModuleMap();

        migrated.moduleProgress = template;

        migrated.completedLessons.forEach((lessonId) => {
            const moduleId = lessonToModule[lessonId];
            if (moduleId && migrated.moduleProgress[moduleId]) {
                migrated.moduleProgress[moduleId].completed++;
            }
        });

        return migrated;
    },

    // Get user progress from localStorage
    getProgress: function () {
        const progress = localStorage.getItem('userProgress');
        if (!progress) return this.getDefaultProgress();
        return this.migrateProgress(JSON.parse(progress));
    },

    // Get default progress structure
    getDefaultProgress: function () {
        return {
            xp: 0,
            level: 1,
            completedLessons: [],
            completedExercises: [],
            badges: [],
            moduleProgress: this.buildModuleProgressTemplate(),
            quizScores: [],
            studyTime: 0,
            currentStreak: 0,
            lastVisit: new Date().toISOString()
        };
    },

    // Save user progress
    saveProgress: function (progress) {
        localStorage.setItem('userProgress', JSON.stringify(progress));
    },

    // Add XP and check for level up
    addXP: function (amount) {
        const progress = this.getProgress();
        progress.xp += amount;

        // Level up logic (every 100 XP)
        const newLevel = Math.floor(progress.xp / 100) + 1;
        if (newLevel > progress.level) {
            progress.level = newLevel;
            this.showNotification(`¡Nivel ${newLevel} alcanzado! 🎉`);
        }

        this.saveProgress(progress);
        return progress;
    },

    // Mark lesson as completed
    completeLesson: function (lessonId, moduleId) {
        const progress = this.getProgress();

        if (!progress.completedLessons.includes(lessonId)) {
            progress.completedLessons.push(lessonId);
            progress.moduleProgress[moduleId].completed++;
            this.addXP(10);
            this.checkBadges(progress);
        }

        this.saveProgress(progress);
        return progress;
    },

    // Mark exercise as completed
    completeExercise: function (exerciseId, score) {
        const progress = this.getProgress();

        if (!progress.completedExercises.includes(exerciseId)) {
            progress.completedExercises.push(exerciseId);
            this.addXP(20);
        }

        progress.quizScores.push({ exerciseId, score, date: new Date().toISOString() });
        this.checkBadges(progress);
        this.saveProgress(progress);
        return progress;
    },

    // Award badge
    awardBadge: function (badgeId) {
        const progress = this.getProgress();

        if (!progress.badges.includes(badgeId)) {
            progress.badges.push(badgeId);
            this.saveProgress(progress);
            this.showNotification(`¡Nuevo badge desbloqueado: ${badgeId}! 🏆`);
        }
    },

    // Check for badge achievements
    checkBadges: function (progress) {
        // Estudiante: Complete first module
        if (progress.completedLessons.length >= 1 && !progress.badges.includes('estudiante')) {
            this.awardBadge('estudiante');
        }

        // Lector Ávido: Complete all lessons
        const totalLessons = Object.values(progress.moduleProgress).reduce((sum, mod) => sum + mod.total, 0);
        if (progress.completedLessons.length >= totalLessons && !progress.badges.includes('lector')) {
            this.awardBadge('lector');
        }

        // Practicante: Complete 10 exercises
        if (progress.completedExercises.length >= 10 && !progress.badges.includes('practicante')) {
            this.awardBadge('practicante');
        }

        // Perfeccionista: 100% in all quizzes
        const allPerfect = progress.quizScores.length > 0 &&
            progress.quizScores.every(s => s.score === 100);
        if (allPerfect && !progress.badges.includes('perfeccionista')) {
            this.awardBadge('perfeccionista');
        }
    },

    // Show notification
    showNotification: function (message) {
        // Simple notification - could be enhanced with a toast library
        alert(message);
    },

    // Get quiz accuracy
    getQuizAccuracy: function () {
        const progress = this.getProgress();
        if (progress.quizScores.length === 0) return 0;

        const average = progress.quizScores.reduce((sum, s) => sum + s.score, 0) / progress.quizScores.length;
        return Math.round(average);
    },

    // Update streak
    updateStreak: function () {
        const progress = this.getProgress();
        const lastVisit = new Date(progress.lastVisit);
        const today = new Date();
        const diffDays = Math.floor((today - lastVisit) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            progress.currentStreak++;
        } else if (diffDays > 1) {
            progress.currentStreak = 1;
        }

        progress.lastVisit = today.toISOString();
        this.saveProgress(progress);
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Storage;
}
