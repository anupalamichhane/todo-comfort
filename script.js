let tasks = [];

function updateDate() {
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    document.getElementById('currentDay').textContent = days[now.getDay()];
    document.getElementById('currentDate').textContent = `${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()]}`;
}

function updateProgress() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    document.getElementById('progressFill').style.width = progressPercent + '%';
    document.getElementById('progressText').textContent = `${completedTasks} / ${totalTasks} tasks done`;

    // Update stats
    const statsEmoji = document.getElementById('statsEmoji');
    const statsText = document.getElementById('statsText');

    if (totalTasks === 0) {
        statsEmoji.textContent = '✨';
        statsText.textContent = 'Ready to be productive today?';
    } else if (completedTasks === totalTasks) {
        statsEmoji.textContent = '🎉';
        statsText.textContent = 'All done! Great work!';
    } else if (progressPercent >= 75) {
        statsEmoji.textContent = '💪';
        statsText.textContent = 'Almost there! Keep going!';
    } else if (progressPercent >= 50) {
        statsEmoji.textContent = '📈';
        statsText.textContent = 'Halfway done! Nice progress!';
    } else {
        statsEmoji.textContent = '🚀';
        statsText.textContent = 'Let\'s get things done!';
    }
}

function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    tasksList.innerHTML = '';

    tasks.forEach((task, index) => {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;

        taskItem.innerHTML = `
            <div class="task-content">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="toggleTask(${index})">
                    ${task.completed ? '✓' : ''}
                </div>
                <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
            </div>
            <button class="delete-btn" onclick="deleteTask(${index})">×</button>
        `;

        tasksList.appendChild(taskItem);
    });

    updateProgress();
}

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText) {
        tasks.push({
            text: taskText,
            completed: false
        });
        taskInput.value = '';
        renderTasks();
    }
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

// Allow Enter key to add tasks
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('taskInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Initialize
    updateDate();
    updateProgress();

    // Initialize with empty tasks
    renderTasks();
});