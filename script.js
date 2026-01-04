// Data Models
const STORAGE_KEYS = {
    CALORIES: 'fitness_calories',
    STEPS: 'fitness_steps',
    PROTEIN: 'fitness_protein',
    PROGRESS: 'fitness_progress',
    WORKOUTS: 'fitness_workouts'
};

const DEFAULT_GOALS = {
    CALORIES: 2000,
    STEPS: 10000,
    PROTEIN: 150
};

// Current selected date
let currentDate = getToday();

// Utility Functions
function formatDate(date) {
    if (!date) return getToday();
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getToday() {
    return formatDate(new Date());
}

function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error loading from localStorage:', e);
        return [];
    }
}

// Calorie Goal Functions
function getCalorieGoal() {
    try {
        const goal = localStorage.getItem('fitness_calorie_goal');
        return goal ? parseFloat(goal) : DEFAULT_GOALS.CALORIES;
    } catch (e) {
        console.error('Error loading calorie goal:', e);
        return DEFAULT_GOALS.CALORIES;
    }
}

function setCalorieGoal(goal) {
    try {
        const numGoal = parseFloat(goal);
        if (isNaN(numGoal) || numGoal <= 0) {
            return false;
        }
        localStorage.setItem('fitness_calorie_goal', numGoal.toString());
        return true;
    } catch (e) {
        console.error('Error saving calorie goal:', e);
        return false;
    }
}

// Calories Tracker Functions
function addCalorieEntry(food, calories, date) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.CALORIES);
    entries.push({
        id: Date.now(),
        date: formatDate(date),
        food: food,
        calories: parseFloat(calories)
    });
    saveToLocalStorage(STORAGE_KEYS.CALORIES, entries);
}

function getDailyCalories(date) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.CALORIES);
    const dateStr = formatDate(date);
    return entries
        .filter(entry => entry.date === dateStr)
        .reduce((sum, entry) => sum + entry.calories, 0);
}

function deleteCalorieEntry(id) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.CALORIES);
    const filtered = entries.filter(entry => entry.id !== id);
    saveToLocalStorage(STORAGE_KEYS.CALORIES, filtered);
}

function renderCaloriesTracker() {
    const dateStr = formatDate(currentDate);
    const entries = loadFromLocalStorage(STORAGE_KEYS.CALORIES)
        .filter(entry => entry.date === dateStr)
        .sort((a, b) => b.id - a.id);
    
    const total = getDailyCalories(currentDate);
    const goal = getCalorieGoal();
    const percentage = Math.min((total / goal) * 100, 100);

    // Update summary
    document.getElementById('calories-total').textContent = Math.round(total);
    const goalElement = document.getElementById('calories-goal');
    const goalInput = document.getElementById('calories-goal-input');
    if (goalElement && !goalInput.classList.contains('editing')) {
        goalElement.textContent = Math.round(goal);
    }
    document.getElementById('calories-progress').style.width = `${percentage}%`;
    document.getElementById('calories-progress').textContent = `${Math.round(percentage)}%`;

    // Render entries
    const entriesContainer = document.getElementById('calories-entries');
    if (entries.length === 0) {
        entriesContainer.innerHTML = '<p class="empty-state">No entries yet. Add your first meal!</p>';
        return;
    }

    entriesContainer.innerHTML = entries.map((entry, index) => `
        <div class="entry-item" style="animation-delay: ${index * 0.05}s">
            <div class="entry-info">
                <div class="entry-name">${escapeHtml(entry.food)}</div>
                <div class="entry-value">${entry.calories} kcal</div>
            </div>
            <div class="entry-actions">
                <button class="btn btn-danger" onclick="deleteCalorieEntry(${entry.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Steps Tracker Functions
function addSteps(steps, date) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.STEPS);
    const dateStr = formatDate(date);
    const existingIndex = entries.findIndex(entry => entry.date === dateStr);
    
    if (existingIndex >= 0) {
        entries[existingIndex].steps = parseFloat(steps);
    } else {
        entries.push({
            id: Date.now(),
            date: dateStr,
            steps: parseFloat(steps)
        });
    }
    saveToLocalStorage(STORAGE_KEYS.STEPS, entries);
}

function getDailySteps(date) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.STEPS);
    const dateStr = formatDate(date);
    const entry = entries.find(e => e.date === dateStr);
    return entry ? entry.steps : 0;
}

function renderStepsTracker() {
    const steps = getDailySteps(currentDate);
    const goal = DEFAULT_GOALS.STEPS;
    const percentage = Math.min((steps / goal) * 100, 100);

    document.getElementById('steps-count').textContent = Math.round(steps).toLocaleString();
    document.getElementById('steps-goal').textContent = goal.toLocaleString();
    document.getElementById('steps-progress').style.width = `${percentage}%`;
    document.getElementById('steps-progress').textContent = `${Math.round(percentage)}%`;
}

// Protein Tracker Functions
function addProtein(source, amount, date) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.PROTEIN);
    entries.push({
        id: Date.now(),
        date: formatDate(date),
        source: source,
        protein: parseFloat(amount)
    });
    saveToLocalStorage(STORAGE_KEYS.PROTEIN, entries);
}

function getDailyProtein(date) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.PROTEIN);
    const dateStr = formatDate(date);
    return entries
        .filter(entry => entry.date === dateStr)
        .reduce((sum, entry) => sum + entry.protein, 0);
}

function deleteProteinEntry(id) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.PROTEIN);
    const filtered = entries.filter(entry => entry.id !== id);
    saveToLocalStorage(STORAGE_KEYS.PROTEIN, filtered);
}

function renderProteinTracker() {
    const dateStr = formatDate(currentDate);
    const entries = loadFromLocalStorage(STORAGE_KEYS.PROTEIN)
        .filter(entry => entry.date === dateStr)
        .sort((a, b) => b.id - a.id);
    
    const total = getDailyProtein(currentDate);
    const goal = DEFAULT_GOALS.PROTEIN;
    const percentage = Math.min((total / goal) * 100, 100);

    document.getElementById('protein-total').textContent = Math.round(total * 10) / 10;
    document.getElementById('protein-goal').textContent = goal;
    document.getElementById('protein-progress').style.width = `${percentage}%`;
    document.getElementById('protein-progress').textContent = `${Math.round(percentage)}%`;

    const entriesContainer = document.getElementById('protein-entries');
    if (entries.length === 0) {
        entriesContainer.innerHTML = '<p class="empty-state">No entries yet. Add your first protein source!</p>';
        return;
    }

    entriesContainer.innerHTML = entries.map((entry, index) => `
        <div class="entry-item" style="animation-delay: ${index * 0.05}s">
            <div class="entry-info">
                <div class="entry-name">${escapeHtml(entry.source)}</div>
                <div class="entry-value">${entry.protein}g protein</div>
            </div>
            <div class="entry-actions">
                <button class="btn btn-danger" onclick="deleteProteinEntry(${entry.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

// Progress Tracker Functions
function addProgressEntry(weight, bodyFat, date, notes) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.PROGRESS);
    entries.push({
        id: Date.now(),
        date: formatDate(date),
        weight: parseFloat(weight),
        bodyFat: bodyFat ? parseFloat(bodyFat) : null,
        notes: notes || ''
    });
    entries.sort((a, b) => new Date(a.date) - new Date(b.date));
    saveToLocalStorage(STORAGE_KEYS.PROGRESS, entries);
}

function deleteProgressEntry(id) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.PROGRESS);
    const filtered = entries.filter(entry => entry.id !== id);
    saveToLocalStorage(STORAGE_KEYS.PROGRESS, filtered);
}

function renderProgressTracker() {
    const entries = loadFromLocalStorage(STORAGE_KEYS.PROGRESS)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    const entriesContainer = document.getElementById('progress-entries');
    if (entries.length === 0) {
        entriesContainer.innerHTML = '<p class="empty-state">No entries yet. Start tracking your progress!</p>';
        return;
    }

    entriesContainer.innerHTML = `
        <table class="progress-table">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Weight (kg)</th>
                    <th>Body Fat %</th>
                    <th>Notes</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${entries.map(entry => `
                    <tr>
                        <td>${formatDisplayDate(entry.date)}</td>
                        <td>${entry.weight.toFixed(1)}</td>
                        <td>${entry.bodyFat ? entry.bodyFat.toFixed(1) : 'N/A'}</td>
                        <td>${escapeHtml(entry.notes) || '-'}</td>
                        <td>
                            <button class="btn btn-danger" onclick="deleteProgressEntry(${entry.id})">Delete</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Workout Tracker Functions
function addWorkoutExercise(exerciseName, sets, reps, weight, date) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.WORKOUTS);
    const dateStr = formatDate(date);
    
    let dayEntry = entries.find(e => e.date === dateStr);
    if (!dayEntry) {
        dayEntry = {
            id: Date.now(),
            date: dateStr,
            exercises: []
        };
        entries.push(dayEntry);
    }

    dayEntry.exercises.push({
        id: Date.now(),
        name: exerciseName,
        sets: parseInt(sets),
        reps: parseInt(reps),
        weight: parseFloat(weight)
    });

    saveToLocalStorage(STORAGE_KEYS.WORKOUTS, entries);
}

function deleteWorkoutExercise(date, exerciseId) {
    const entries = loadFromLocalStorage(STORAGE_KEYS.WORKOUTS);
    const dateStr = formatDate(date);
    const dayEntry = entries.find(e => e.date === dateStr);
    
    if (dayEntry) {
        dayEntry.exercises = dayEntry.exercises.filter(ex => ex.id !== exerciseId);
        if (dayEntry.exercises.length === 0) {
            const index = entries.findIndex(e => e.date === dateStr);
            entries.splice(index, 1);
        }
    }
    
    saveToLocalStorage(STORAGE_KEYS.WORKOUTS, entries);
}

function renderWorkoutTracker() {
    const dateStr = formatDate(currentDate);
    const entries = loadFromLocalStorage(STORAGE_KEYS.WORKOUTS);
    const dayEntry = entries.find(e => e.date === dateStr);

    // Render today's workout
    const workoutContainer = document.getElementById('workout-entries');
    if (!dayEntry || dayEntry.exercises.length === 0) {
        workoutContainer.innerHTML = '<p class="empty-state">No exercises logged yet. Add your first exercise!</p>';
    } else {
        workoutContainer.innerHTML = dayEntry.exercises.map((exercise, index) => `
            <div class="workout-item" style="animation-delay: ${index * 0.05}s">
                <div class="workout-info">
                    <div class="exercise-name">${escapeHtml(exercise.name)}</div>
                    <div class="exercise-details">${exercise.sets} sets × ${exercise.reps} reps @ ${exercise.weight}kg</div>
                </div>
                <div class="workout-actions">
                    <button class="btn btn-danger" onclick="deleteWorkoutExercise('${dateStr}', ${exercise.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    // Render exercise history
    renderExerciseHistory();
}

function renderExerciseHistory() {
    const entries = loadFromLocalStorage(STORAGE_KEYS.WORKOUTS)
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Group exercises by name
    const exerciseMap = {};
    entries.forEach(dayEntry => {
        dayEntry.exercises.forEach(exercise => {
            if (!exerciseMap[exercise.name]) {
                exerciseMap[exercise.name] = [];
            }
            exerciseMap[exercise.name].push({
                date: dayEntry.date,
                ...exercise
            });
        });
    });

    const historyContainer = document.getElementById('exercise-history');
    const exerciseNames = Object.keys(exerciseMap).sort();

    if (exerciseNames.length === 0) {
        historyContainer.innerHTML = '<p class="empty-state">Complete workouts to see your progress here!</p>';
        return;
    }

    historyContainer.innerHTML = exerciseNames.map(exerciseName => {
        const sessions = exerciseMap[exerciseName]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 10); // Show last 10 sessions

        return `
            <div class="exercise-history-item">
                <div class="exercise-title">${escapeHtml(exerciseName)}</div>
                ${sessions.map(session => `
                    <div class="exercise-session">
                        <div class="exercise-session-date">${formatDisplayDate(session.date)}</div>
                        <div class="exercise-session-details">${session.sets} sets × ${session.reps} reps @ ${session.weight}kg</div>
                    </div>
                `).join('')}
            </div>
        `;
    }).join('');
}

// Helper Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDisplayDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function refreshAllSections() {
    renderCaloriesTracker();
    renderStepsTracker();
    renderProteinTracker();
    renderProgressTracker();
    renderWorkoutTracker();
}

// Event Listeners
function initApp() {
    // Set today's date in date input
    document.getElementById('date-input').value = currentDate;

    // Tab Navigation
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            
            // Update active tab
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active section
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            document.getElementById(section).classList.add('active');
        });
    });

    // Date Selector
    document.getElementById('date-input').addEventListener('change', (e) => {
        currentDate = e.target.value;
        refreshAllSections();
    });

    document.getElementById('today-btn').addEventListener('click', () => {
        currentDate = getToday();
        document.getElementById('date-input').value = currentDate;
        refreshAllSections();
    });

    // Calories Form
    document.getElementById('calories-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const food = document.getElementById('food-name').value.trim();
        const calories = document.getElementById('food-calories').value;
        
        if (!food || !calories) return;
        
        addCalorieEntry(food, calories, currentDate);
        document.getElementById('calories-form').reset();
        renderCaloriesTracker();
    });

    // Calorie Goal Edit
    const goalEditBtn = document.getElementById('calories-goal-edit');
    const goalElement = document.getElementById('calories-goal');
    const goalInput = document.getElementById('calories-goal-input');
    
    function startEditingGoal() {
        const currentGoal = getCalorieGoal();
        goalInput.value = Math.round(currentGoal);
        goalElement.style.display = 'none';
        goalInput.style.display = 'inline-block';
        goalInput.classList.add('editing');
        goalEditBtn.style.display = 'none';
        goalInput.focus();
        goalInput.select();
    }
    
    function saveGoal() {
        const newGoal = goalInput.value.trim();
        if (newGoal && setCalorieGoal(newGoal)) {
            goalInput.classList.remove('editing');
            goalElement.style.display = 'inline';
            goalInput.style.display = 'none';
            goalEditBtn.style.display = 'inline-block';
            renderCaloriesTracker();
        } else {
            // Invalid input, revert
            const currentGoal = getCalorieGoal();
            goalInput.value = Math.round(currentGoal);
            goalInput.classList.remove('editing');
            goalElement.style.display = 'inline';
            goalInput.style.display = 'none';
            goalEditBtn.style.display = 'inline-block';
        }
    }
    
    if (goalEditBtn && goalInput) {
        goalEditBtn.addEventListener('click', startEditingGoal);
        
        goalInput.addEventListener('blur', saveGoal);
        
        goalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveGoal();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                goalInput.classList.remove('editing');
                goalElement.style.display = 'inline';
                goalInput.style.display = 'none';
                goalEditBtn.style.display = 'inline-block';
            }
        });
    }

    // Steps Form
    document.getElementById('steps-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const steps = document.getElementById('steps-input').value;
        
        if (!steps) return;
        
        addSteps(steps, currentDate);
        document.getElementById('steps-form').reset();
        renderStepsTracker();
    });

    // Quick add buttons for steps
    document.querySelectorAll('.quick-add-buttons .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const addValue = parseInt(btn.dataset.add);
            const currentSteps = getDailySteps(currentDate);
            const newSteps = currentSteps + addValue;
            document.getElementById('steps-input').value = newSteps;
        });
    });

    // Protein Form
    document.getElementById('protein-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const source = document.getElementById('protein-source').value.trim();
        const amount = document.getElementById('protein-amount').value;
        
        if (!source || !amount) return;
        
        addProtein(source, amount, currentDate);
        document.getElementById('protein-form').reset();
        renderProteinTracker();
    });

    // Progress Form
    document.getElementById('progress-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const weight = document.getElementById('progress-weight').value;
        const bodyFat = document.getElementById('progress-bodyfat').value;
        const notes = document.getElementById('progress-notes').value.trim();
        
        if (!weight) return;
        
        addProgressEntry(weight, bodyFat, currentDate, notes);
        document.getElementById('progress-form').reset();
        renderProgressTracker();
    });

    // Workout Form
    document.getElementById('workout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const exerciseName = document.getElementById('exercise-name').value.trim();
        const sets = document.getElementById('exercise-sets').value;
        const reps = document.getElementById('exercise-reps').value;
        const weight = document.getElementById('exercise-weight').value;
        
        if (!exerciseName || !sets || !reps || !weight) return;
        
        addWorkoutExercise(exerciseName, sets, reps, weight, currentDate);
        document.getElementById('exercise-name').value = '';
        document.getElementById('exercise-sets').value = '';
        document.getElementById('exercise-reps').value = '';
        document.getElementById('exercise-weight').value = '';
        renderWorkoutTracker();
    });

    // Initial render
    refreshAllSections();
}

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Make delete functions global for onclick handlers
window.deleteCalorieEntry = deleteCalorieEntry;
window.deleteProteinEntry = deleteProteinEntry;
window.deleteProgressEntry = deleteProgressEntry;
window.deleteWorkoutExercise = deleteWorkoutExercise;



