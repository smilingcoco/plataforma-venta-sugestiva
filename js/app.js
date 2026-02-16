// Main application logic
class AcademiaApp {
    constructor() {
        this.currentPage = 'dashboard';
        this.currentModule = null;
        this.currentLesson = null;
        this.progress = Storage.getProgress();

        this.init();
    }

    init() {
        // Update streak on app load
        Storage.updateStreak();

        // Initialize navigation
        this.setupNavigation();

        // Render initial dashboard
        this.renderDashboard();

        // Render badges
        this.renderBadges();

        // Setup event listeners
        this.setupEventListeners();
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigateTo(page);
            });
        });
    }

    setupEventListeners() {
        // Add any global event listeners here
    }

    navigateTo(page) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

        // Show selected page
        document.getElementById(`${page}-page`).classList.add('active');

        // Update nav active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });

        this.currentPage = page;

        // Render page content
        if (page === 'dashboard') {
            this.renderDashboard();
        } else if (page === 'lessons') {
            this.renderLessons();
        } else if (page === 'exercises') {
            this.renderExercises();
        } else if (page === 'progress') {
            this.renderProgress();
        }
    }

    renderDashboard() {
        this.progress = Storage.getProgress();

        // Update stats
        document.getElementById('totalXP').textContent = this.progress.xp;
        document.getElementById('userLevel').textContent = this.progress.level;
        document.getElementById('completedLessons').textContent = this.progress.completedLessons.length;
        document.getElementById('exercisesCompleted').textContent = this.progress.completedExercises.length;
        document.getElementById('badgesEarned').textContent = this.progress.badges.length;

        // Calculate overall progress
        const totalLessons = Object.values(this.progress.moduleProgress).reduce((sum, mod) => sum + mod.total, 0);
        const completedLessons = this.progress.completedLessons.length;
        const overallProgress = Math.round((completedLessons / totalLessons) * 100);

        const totalLessonsEl = document.getElementById('totalLessonsCount');
        if (totalLessonsEl) totalLessonsEl.textContent = totalLessons;

        document.getElementById('overallProgress').textContent = `${overallProgress}%`;
        document.getElementById('overallProgressBar').style.width = `${overallProgress}%`;

        // Update module progress
        this.updateModuleProgress();
    }

    updateModuleProgress() {
        Object.keys(this.progress.moduleProgress).forEach(moduleId => {
            const moduleCard = document.querySelector(`[data-module="${moduleId}"]`);
            if (moduleCard) {
                const progress = this.progress.moduleProgress[moduleId];
                const percentage = Math.round((progress.completed / progress.total) * 100);

                const progressBar = moduleCard.querySelector('.progress-fill');
                const lessonsText = moduleCard.querySelector('.module-lessons');

                if (progressBar) progressBar.style.width = `${percentage}%`;
                if (lessonsText) lessonsText.textContent = `${progress.completed}/${progress.total} lecciones`;
            }
        });
    }

    renderBadges() {
        const badgesGrid = document.getElementById('badgesGrid');
        if (!badgesGrid) return;

        badgesGrid.innerHTML = '';

        BADGES_DATA.forEach(badge => {
            const isUnlocked = this.progress.badges.includes(badge.id);
            const badgeEl = document.createElement('div');
            badgeEl.className = `badge-item ${isUnlocked ? '' : 'locked'}`;
            badgeEl.innerHTML = `
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-name">${badge.name}</div>
                <div class="badge-description">${badge.description}</div>
            `;
            badgesGrid.appendChild(badgeEl);
        });
    }

    renderLessons() {
        const lessonsContent = document.getElementById('lessonsContent');
        if (!lessonsContent) return;

        lessonsContent.innerHTML = '<div class="modules-grid"></div>';
        const modulesGrid = lessonsContent.querySelector('.modules-grid');

        Object.values(LESSONS_DATA).forEach(module => {
            const moduleCard = document.createElement('div');
            moduleCard.className = 'module-card';
            moduleCard.innerHTML = `
                <div class="module-icon">${module.icon}</div>
                <h3 class="module-title">${module.title}</h3>
                <p class="module-description">${module.lessons.length} lecciones disponibles</p>
                <button class="btn btn-primary" onclick="app.showModuleLessons('${module.id}')">Ver Lecciones</button>
            `;
            modulesGrid.appendChild(moduleCard);
        });
    }

    showModuleLessons(moduleId) {
        const module = LESSONS_DATA[moduleId];
        if (!module) return;

        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <h2>${module.title}</h2>
            <div class="lessons-list" style="margin-top: 2rem;">
                ${module.lessons.map((lesson, index) => {
            const isCompleted = this.progress.completedLessons.includes(lesson.id);
            return `
                        <div class="lesson-card-item ${isCompleted ? 'completed' : ''}">
                            <div class="lesson-info">
                                <h4>
                                    ${isCompleted ? '✅' : '📝'} Lección ${index + 1}: ${lesson.title}
                                </h4>
                                <p>+${lesson.xp} XP</p>
                            </div>
                            <button class="btn btn-primary" onclick="app.showLesson('${moduleId}', '${lesson.id}')">
                                ${isCompleted ? 'Revisar' : 'Comenzar'}
                            </button>
                        </div>
                    `;
        }).join('')}
            </div>
        `;

        this.openModal();
    }

    showLesson(moduleId, lessonId) {
        const module = LESSONS_DATA[moduleId];
        const lesson = module.lessons.find(l => l.id === lessonId);
        if (!lesson) return;

        const isCompleted = this.progress.completedLessons.includes(lessonId);

        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="lesson-content">
                ${lesson.content}
                <div style="margin-top: 2rem; padding-top: 2rem; border-top: 2px solid #e2e8f0; text-align: center;">
                    ${!isCompleted ? `
                        <button class="btn btn-primary" onclick="app.completeLesson('${moduleId}', '${lessonId}')" style="padding: 1rem 2rem; font-size: 1.125rem;">
                            ✅ Marcar como Completada (+${lesson.xp} XP)
                        </button>
                    ` : `
                        <p style="color: #10b981; font-weight: 600; font-size: 1.125rem;">✅ Lección Completada</p>
                    `}
                </div>
            </div>
        `;

        this.openModal();
    }

    completeLesson(moduleId, lessonId) {
        Storage.completeLesson(lessonId, moduleId);
        this.progress = Storage.getProgress();
        this.showLesson(moduleId, lessonId);
        this.renderDashboard();
        this.renderBadges();
    }

    renderExercises() {
        // Exercises are already in HTML, just ensure they're visible
    }

    renderProgress() {
        // Update certification status
        this.updateCertificationStatus();

        // Update detailed stats
        document.getElementById('studyTime').textContent = `${Math.round(this.progress.studyTime / 60)} horas`;
        document.getElementById('currentStreak').textContent = `${this.progress.currentStreak} días`;
        document.getElementById('quizAccuracy').textContent = `${Storage.getQuizAccuracy()}%`;
    }

    updateCertificationStatus() {
        const totalLessons = Object.values(this.progress.moduleProgress).reduce((sum, mod) => sum + mod.total, 0);
        const completedLessons = this.progress.completedLessons.length;
        const avgScore = Storage.getQuizAccuracy();

        // Nivel 1: Modules 1-2 with 80%+
        const nivel1Lessons = this.progress.moduleProgress.fundamentos.total + this.progress.moduleProgress.tecnicas.total;
        const nivel1Completed = this.progress.moduleProgress.fundamentos.completed + this.progress.moduleProgress.tecnicas.completed;
        const nivel1Unlocked = nivel1Completed >= nivel1Lessons && avgScore >= 80;

        // Nivel 2: Modules 3-4 with 85%+
        const nivel2Lessons = nivel1Lessons + this.progress.moduleProgress.frases.total + this.progress.moduleProgress.errores.total;
        const nivel2Completed = nivel1Completed + this.progress.moduleProgress.frases.completed + this.progress.moduleProgress.errores.completed;
        const nivel2Unlocked = nivel2Completed >= nivel2Lessons && avgScore >= 85;

        // Nivel 3: All modules with 90%+
        const nivel3Unlocked = completedLessons >= totalLessons && avgScore >= 90;

        this.updateCertCard('cert-nivel1', nivel1Unlocked);
        this.updateCertCard('cert-nivel2', nivel2Unlocked);
        this.updateCertCard('cert-nivel3', nivel3Unlocked);
    }

    updateCertCard(cardId, unlocked) {
        const card = document.getElementById(cardId);
        if (!card) return;

        const status = card.querySelector('.cert-status');
        if (unlocked) {
            card.classList.add('unlocked');
            status.classList.remove('locked');
            status.classList.add('unlocked');
            status.textContent = '🎉 Desbloqueado';
        } else {
            card.classList.remove('unlocked');
            status.classList.add('locked');
            status.classList.remove('unlocked');
            status.textContent = '🔒 Bloqueado';
        }
    }

    openModal() {
        document.getElementById('modal').classList.add('active');
    }

    closeModal() {
        document.getElementById('modal').classList.remove('active');
    }
}

// Global functions for onclick handlers
function navigateTo(page) {
    app.navigateTo(page);
}

function navigateToModule(moduleId) {
    app.navigateTo('lessons');
    setTimeout(() => app.showModuleLessons(moduleId), 100);
}

function closeModal() {
    app.closeModal();
}

function startRolePlay() {
    app.startRolePlayExercise();
}

function startQuiz() {
    app.startQuizExercise();
}

function startPhraseTraining() {
    app.startPhraseTraining();
}

AcademiaApp.prototype.getRubricDimensions = function () {
    return ['seguridad', 'personalizacion', 'timing', 'valor', 'transparencia'];
};

AcademiaApp.prototype.getDefaultRubricForScore = function (score) {
    if (score >= 100) {
        return { seguridad: 5, personalizacion: 5, timing: 5, valor: 5, transparencia: 5 };
    }
    if (score >= 70) {
        return { seguridad: 4, personalizacion: 3, timing: 3, valor: 3, transparencia: 3 };
    }
    if (score >= 40) {
        return { seguridad: 2, personalizacion: 2, timing: 2, valor: 2, transparencia: 2 };
    }
    return { seguridad: 1, personalizacion: 1, timing: 1, valor: 1, transparencia: 1 };
};

AcademiaApp.prototype.getRubricLabel = function (dimension) {
    const labels = {
        seguridad: 'Seguridad',
        personalizacion: 'Personalización',
        timing: 'Timing',
        valor: 'Creación de Valor',
        transparencia: 'Transparencia'
    };
    return labels[dimension] || dimension;
};

// Role-playing exercise
AcademiaApp.prototype.startRolePlayExercise = function () {
    const scenarios = EXERCISES_DATA.rolePlay.scenarios;
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    this.currentScenario = scenario;
    this.currentStep = 0;
    this.scenarioScore = 0;
    this.scenarioRubric = {};

    this.getRubricDimensions().forEach((dimension) => {
        this.scenarioRubric[dimension] = 0;
    });

    this.showRolePlayStep();
};

AcademiaApp.prototype.showRolePlayStep = function () {
    const step = this.currentScenario.steps[this.currentStep];

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${this.currentScenario.title}</h2>
        <div style="background: #f1f5f9; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;">
            <p style="font-weight: 600; color: #475569;">Contexto:</p>
            <p style="color: #64748b;">${this.currentScenario.context}</p>
        </div>
        
        <div style="background: #dbeafe; padding: 1rem; border-radius: 0.5rem; margin: 1rem 0;">
            <p style="font-weight: 600; color: #1e40af;">Situación:</p>
            <p style="color: #1e3a8a;">${step.situation}</p>
        </div>
        
        <h3 style="margin-top: 1.5rem; margin-bottom: 1rem;">¿Qué dices?</h3>
        <div class="options-grid" style="display: grid; gap: 1rem;">
            ${step.options.map((option, index) => `
                <button class="option-btn" onclick="app.selectRolePlayOption(${index})" style="background: white; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 0.5rem; text-align: left; cursor: pointer; transition: all 0.2s; font-size: 1rem;">
                    ${option.text}
                </button>
            `).join('')}
        </div>
        
        <div style="margin-top: 1.5rem; text-align: center; color: #64748b;">
            Paso ${this.currentStep + 1} de ${this.currentScenario.steps.length}
        </div>
    `;

    this.openModal();

    // Add hover effect to options
    setTimeout(() => {
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('mouseenter', function () {
                this.style.borderColor = '#3b82f6';
                this.style.transform = 'translateY(-2px)';
            });
            btn.addEventListener('mouseleave', function () {
                this.style.borderColor = '#e2e8f0';
                this.style.transform = 'translateY(0)';
            });
        });
    }, 100);
};

AcademiaApp.prototype.selectRolePlayOption = function (optionIndex) {
    const step = this.currentScenario.steps[this.currentStep];
    const option = step.options[optionIndex];
    const rubric = option.rubric || this.getDefaultRubricForScore(option.score);

    this.scenarioScore += option.score;
    this.getRubricDimensions().forEach((dimension) => {
        this.scenarioRubric[dimension] += (rubric[dimension] || 0);
    });

    const rubricSummary = this.getRubricDimensions()
        .map((dimension) => `${this.getRubricLabel(dimension)}: ${rubric[dimension] || 0}/5`)
        .join(' · ');

    // Show feedback
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>Así se Sintió en Mesa</h2>
        <div style="background: ${option.score === 100 ? '#d1fae5' : option.score >= 50 ? '#fef3c7' : '#fee2e2'}; padding: 1.5rem; border-radius: 0.75rem; margin: 1.5rem 0;">
            <p style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem;">
                ${option.score === 100 ? '🎉 Clavado' : option.score >= 50 ? '👍 Bien encaminado' : '❌ Aquí se rompió el ritmo'}
            </p>
            <p style="font-size: 1.125rem; color: #1e293b;">${option.feedback}</p>
            <p style="margin-top: 1rem; font-weight: 600;">Impacto de esta decisión: ${option.score}/100</p>
            <p style="margin-top: 0.75rem; color: #475569;"><strong>Rúbrica:</strong> ${rubricSummary}</p>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn btn-primary" onclick="app.nextRolePlayStep()" style="padding: 1rem 2rem; font-size: 1.125rem;">
                ${this.currentStep < this.currentScenario.steps.length - 1 ? 'Siguiente Momento →' : 'Ver Cierre del Servicio'}
            </button>
        </div>
    `;
};

AcademiaApp.prototype.nextRolePlayStep = function () {
    this.currentStep++;

    if (this.currentStep < this.currentScenario.steps.length) {
        this.showRolePlayStep();
    } else {
        this.showRolePlayResults();
    }
};

AcademiaApp.prototype.showRolePlayResults = function () {
    const maxScore = this.currentScenario.steps.length * 100;
    const percentage = Math.round((this.scenarioScore / maxScore) * 100);
    const steps = this.currentScenario.steps.length;
    const rubricDimensions = this.getRubricDimensions();
    const rubricHtml = rubricDimensions.map((dimension) => {
        const maxDimension = steps * 5;
        const dimensionScore = this.scenarioRubric[dimension] || 0;
        const dimensionPct = Math.round((dimensionScore / maxDimension) * 100);
        return `
            <div style="margin-bottom: 0.75rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem; color: #334155;">
                    <span>${this.getRubricLabel(dimension)}</span>
                    <span>${dimensionPct}%</span>
                </div>
                <div style="background: #e2e8f0; height: 8px; border-radius: 999px; overflow: hidden;">
                    <div style="background: #10b981; height: 100%; width: ${dimensionPct}%;"></div>
                </div>
            </div>
        `;
    }).join('');

    Storage.completeExercise(this.currentScenario.id, percentage);
    this.progress = Storage.getProgress();

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>Fin del Turno Simulado</h2>
        <div style="text-align: center; margin: 2rem 0;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">
                ${percentage >= 80 ? '🏆' : percentage >= 60 ? '⭐' : '📝'}
            </div>
            <p style="font-size: 2rem; font-weight: 800; color: #1e3a8a; margin-bottom: 0.5rem;">
                ${percentage}%
            </p>
            <p style="font-size: 1.25rem; color: #64748b;">
                ${percentage >= 80 ? 'Tuviste control de la mesa y buena conversión' : percentage >= 60 ? 'Buen desempeño, con margen claro de mejora' : 'Hay que reforzar lectura de situación y cierre'}
            </p>
        </div>
        
        <div style="background: #f8fafc; padding: 1.5rem; border-radius: 0.75rem; margin: 1.5rem 0;">
            <h3 style="margin-bottom: 1rem;">Lectura del turno:</h3>
            <p>Puntuación total: ${this.scenarioScore}/${maxScore}</p>
            <p>XP ganados en esta simulación: +${this.currentScenario.xp}</p>
        </div>

        <div style="background: #eff6ff; padding: 1.25rem; border-radius: 0.75rem; margin: 1rem 0;">
            <h3 style="margin-bottom: 1rem;">Mapa de competencias en esta mesa</h3>
            ${rubricHtml}
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn btn-primary" onclick="closeModal(); app.renderDashboard();" style="padding: 1rem 2rem;">
                Volver al Entrenamiento
            </button>
        </div>
    `;

    this.renderBadges();
};

// Quiz exercise
AcademiaApp.prototype.startQuizExercise = function () {
    this.currentQuiz = EXERCISES_DATA.quiz.fundamentos;
    this.currentQuestionIndex = 0;
    this.quizScore = 0;
    this.quizAnswers = [];

    this.showQuizQuestion();
};

AcademiaApp.prototype.showQuizQuestion = function () {
    const question = this.currentQuiz[this.currentQuestionIndex];

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>Control de Criterio en Servicio</h2>
        <div style="margin: 1.5rem 0;">
            <p style="color: #64748b; margin-bottom: 0.5rem;">Pregunta ${this.currentQuestionIndex + 1} de ${this.currentQuiz.length}</p>
            <div style="background: #e2e8f0; height: 8px; border-radius: 999px; overflow: hidden;">
                <div style="background: #3b82f6; height: 100%; width: ${((this.currentQuestionIndex + 1) / this.currentQuiz.length) * 100}%; transition: width 0.3s;"></div>
            </div>
        </div>
        
        <div style="background: #dbeafe; padding: 1.5rem; border-radius: 0.75rem; margin: 1.5rem 0;">
            <h3 style="color: #1e3a8a; font-size: 1.25rem;">${question.question}</h3>
        </div>
        
        <div class="quiz-options" style="display: grid; gap: 1rem; margin-top: 1.5rem;">
            ${question.options.map((option, index) => `
                <button class="quiz-option-btn" onclick="app.selectQuizAnswer(${index})" style="background: white; padding: 1.25rem; border: 2px solid #e2e8f0; border-radius: 0.75rem; text-align: left; cursor: pointer; transition: all 0.2s; font-size: 1rem;">
                    <span style="font-weight: 600; color: #3b82f6; margin-right: 0.5rem;">${String.fromCharCode(65 + index)}.</span>
                    ${option}
                </button>
            `).join('')}
        </div>
    `;

    this.openModal();

    // Add hover effects
    setTimeout(() => {
        document.querySelectorAll('.quiz-option-btn').forEach(btn => {
            btn.addEventListener('mouseenter', function () {
                this.style.borderColor = '#3b82f6';
                this.style.backgroundColor = '#f0f9ff';
            });
            btn.addEventListener('mouseleave', function () {
                this.style.borderColor = '#e2e8f0';
                this.style.backgroundColor = 'white';
            });
        });
    }, 100);
};

AcademiaApp.prototype.selectQuizAnswer = function (answerIndex) {
    const question = this.currentQuiz[this.currentQuestionIndex];
    const isCorrect = answerIndex === question.correct;

    if (isCorrect) {
        this.quizScore++;
    }

    this.quizAnswers.push({ questionId: question.id, answer: answerIndex, correct: isCorrect });

    // Show feedback
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${isCorrect ? '✅ Buena Decisión' : '❌ Aquí Hubo Riesgo'}</h2>
        <div style="background: ${isCorrect ? '#d1fae5' : '#fee2e2'}; padding: 1.5rem; border-radius: 0.75rem; margin: 1.5rem 0;">
            <p style="font-size: 1.125rem; color: #1e293b; margin-bottom: 1rem;">
                <strong>Mejor respuesta en este contexto:</strong> ${question.options[question.correct]}
            </p>
            <p style="color: #475569;">${question.explanation}</p>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn btn-primary" onclick="app.nextQuizQuestion()" style="padding: 1rem 2rem; font-size: 1.125rem;">
                ${this.currentQuestionIndex < this.currentQuiz.length - 1 ? 'Siguiente Decisión →' : 'Ver Diagnóstico Final'}
            </button>
        </div>
    `;
};

AcademiaApp.prototype.nextQuizQuestion = function () {
    this.currentQuestionIndex++;

    if (this.currentQuestionIndex < this.currentQuiz.length) {
        this.showQuizQuestion();
    } else {
        this.showQuizResults();
    }
};

AcademiaApp.prototype.showQuizResults = function () {
    const percentage = Math.round((this.quizScore / this.currentQuiz.length) * 100);

    Storage.completeExercise('quiz-fundamentos', percentage);
    this.progress = Storage.getProgress();

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>Diagnóstico Cerrado</h2>
        <div style="text-align: center; margin: 2rem 0;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">
                ${percentage === 100 ? '🏆' : percentage >= 80 ? '⭐' : percentage >= 60 ? '👍' : '📝'}
            </div>
            <p style="font-size: 2.5rem; font-weight: 800; color: #1e3a8a; margin-bottom: 0.5rem;">
                ${percentage}%
            </p>
            <p style="font-size: 1.25rem; color: #64748b;">
                ${this.quizScore} de ${this.currentQuiz.length} decisiones sólidas
            </p>
        </div>
        
        <div style="background: #f8fafc; padding: 1.5rem; border-radius: 0.75rem; margin: 1.5rem 0;">
            <h3 style="margin-bottom: 1rem;">Lectura del diagnóstico:</h3>
            <p style="font-size: 1.125rem;">
                ${percentage === 100 ? 'Criterio impecable. Puedes mentorizar este bloque.' :
            percentage >= 80 ? 'Muy buen criterio. Ajustes finos y subes al siguiente nivel.' :
                percentage >= 60 ? 'Base correcta. Falta afinar decisiones en situaciones de presión.' :
                    'Necesitas repasar el módulo y practicar más escenarios.'}
            </p>
            <p style="margin-top: 1rem;">XP ganados en este bloque: +20</p>
        </div>
        
        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn btn-primary" onclick="closeModal(); app.renderDashboard();" style="padding: 1rem 2rem;">
                Volver al Entrenamiento
            </button>
        </div>
    `;

    this.renderBadges();
};

// Phrase training exercise
AcademiaApp.prototype.startPhraseTraining = function () {
    const categories = EXERCISES_DATA.phraseTraining.categories;
    const category = categories[Math.floor(Math.random() * categories.length)];
    this.currentPhraseCategory = category;
    this.currentPhraseIndex = 0;
    this.showingFront = true;

    this.showPhraseCard();
};

AcademiaApp.prototype.showPhraseCard = function () {
    const phrase = this.currentPhraseCategory.phrases[this.currentPhraseIndex];

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>Entrenamiento de Respuesta Natural</h2>
        <p style="color: #64748b; margin-bottom: 1.5rem;">Categoría: ${this.currentPhraseCategory.category}</p>
        
        <div style="margin: 2rem 0;">
            <p style="color: #64748b; margin-bottom: 0.5rem; text-align: center;">
                Escena ${this.currentPhraseIndex + 1} de ${this.currentPhraseCategory.phrases.length}
            </p>
        </div>
        
        <div class="flashcard" onclick="app.flipCard()" style="background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); color: white; padding: 3rem; border-radius: 1rem; min-height: 200px; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); transition: transform 0.3s;">
            <p style="font-size: 1.5rem; text-align: center; font-weight: 600;">
                ${this.showingFront ? phrase.front : phrase.back}
            </p>
        </div>
        
        <p style="text-align: center; color: #64748b; margin-top: 1rem; font-size: 0.875rem;">
            Pulsa la tarjeta: primero contexto, luego frase lista para usar
        </p>
        
        <div style="display: flex; gap: 1rem; margin-top: 2rem; justify-content: center;">
            <button class="btn" onclick="app.previousPhrase()" style="background: #f1f5f9; color: #475569; padding: 0.75rem 1.5rem;">
                ← Anterior
            </button>
            <button class="btn btn-primary" onclick="app.nextPhrase()" style="padding: 0.75rem 1.5rem;">
                Siguiente →
            </button>
        </div>
    `;

    this.openModal();

    // Add hover effect to flashcard
    setTimeout(() => {
        const flashcard = document.querySelector('.flashcard');
        flashcard.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.02)';
        });
        flashcard.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)';
        });
    }, 100);
};

AcademiaApp.prototype.flipCard = function () {
    this.showingFront = !this.showingFront;
    this.showPhraseCard();
};

AcademiaApp.prototype.nextPhrase = function () {
    this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.currentPhraseCategory.phrases.length;
    this.showingFront = true;
    this.showPhraseCard();
};

AcademiaApp.prototype.previousPhrase = function () {
    this.currentPhraseIndex = (this.currentPhraseIndex - 1 + this.currentPhraseCategory.phrases.length) % this.currentPhraseCategory.phrases.length;
    this.showingFront = true;
    this.showPhraseCard();
};

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new AcademiaApp();
});
