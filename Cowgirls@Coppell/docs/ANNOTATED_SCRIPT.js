/* ANNOTATED SCHOOL-SUBMISSION COPY
   This file mirrors script.js. It is documentation only; the project entry page
   does not load script.js, so this copy does not change application behavior.

   ==========================================
   1. CAMPUS ANNOUNCEMENTS DATASET
   ========================================== */
const announcementsData = [
    {
        id: 1,
        title: "Spring Semester Final Exam Schedule Released",
        category: "academics",
        date: "May 10 - May 14",
        description: "Review the official CHS final exam timetable and bell schedule modifications for all grade levels.",
        tag: "Academics"
    },
    {
        id: 2,
        title: "Cowboys Varsity Football Bi-District Playoff",
        category: "athletics",
        date: "Friday at 7:00 PM",
        description: "Join us at Buddy Echols Field as our Cowboys take on regional rivals. Get your student tickets early!",
        tag: "Athletics"
    },
    {
        id: 3,
        title: "TSA State Competition Team Meeting",
        category: "clubs",
        date: "Thursday After School (Room 214)",
        description: "Mandatory check-in for all state-qualifying web design and engineering project entries. Bring your documentation folders.",
        tag: "Clubs & TSA"
    },
    {
        id: 4,
        title: "Course Registration Window for Next Year",
        category: "academics",
        date: "Deadline: Next Friday",
        description: "Meet with your academic counselors to finalize AP and elective course selections for the upcoming school year.",
        tag: "Academics"
    }
];

/* ==========================================
   2. DOM ELEMENTS & INITIALIZATION
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    renderAnnouncements(announcementsData);
    loadSavedTasks();
    setupEventListeners();
});


/* ==========================================
   3. DYNAMIC ANNOUNCEMENTS FILTERING
   ========================================== */
function renderAnnouncements(items) {
    const container = document.getElementById('announcementsContainer');
    if (!container) return;

    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = `<p style="color: #64748b; grid-column: 1/-1;">No announcements found for this category.</p>`;
        return;
    }

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <span style="display: inline-block; background: #fee2e2; color: #990000; padding: 0.2rem 0.6rem; border-radius: 4px; font-size: 0.75rem; font-weight: 700; margin-bottom: 0.5rem;">${item.tag}</span>
            <h3>${item.title}</h3>
            <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.5rem;">📅 ${item.date}</p>
            <p>${item.description}</p>
        `;
        container.appendChild(card);
    });
}

function setupEventListeners() {
    // Filter buttons logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');
            if (category === 'all') {
                renderAnnouncements(announcementsData);
            } else {
                const filtered = announcementsData.filter(item => item.category === category);
                renderAnnouncements(filtered);
            }
        });
    });

    // Student Checklist / Study Task Form
    const taskForm = document.getElementById('taskForm');
    if (taskForm) {
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('taskInput');
            const taskText = input.value.trim();

            if (taskText !== '') {
                saveTaskToLocalStorage(taskText);
                input.value = '';
                loadSavedTasks();
            }
        });
    }
}


/* ==========================================
   4. LOCALSTORAGE STUDENT STUDY PLANNER
   ========================================== */
function saveTaskToLocalStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
}

function loadSavedTasks() {
    const taskList = document.getElementById('taskList');
    if (!taskList) return;

    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = `<li style="color: #64748b; font-size: 0.9rem; padding: 0.5rem 0;">No active tasks. Add a reminder below!</li>`;
        return;
    }

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #e2e8f0; font-size: 0.95rem;";
        li.innerHTML = `
            <span style="${task.completed ? 'text-decoration: line-through; color: #94a3b8;' : ''}">${task.text}</span>
            <div>
                <button onclick="toggleTask(${index})" style="background: #10b981; color: white; border: none; padding: 0.2rem 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.8rem; margin-right: 5px;">✓</button>
                <button onclick="deleteTask(${index})" style="background: #ef4444; color: white; border: none; padding: 0.2rem 0.5rem; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">✕</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

window.toggleTask = function(index) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
    loadSavedTasks();
}

window.deleteTask = function(index) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    tasks.splice(index, 1);
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
    loadSavedTasks();
}