/* ANNOTATED SCHOOL-SUBMISSION COPY
   This file mirrors script.js. It is documentation only; the project entry page
   does not load script.js, so this copy does not change application behavior.

   ==========================================
   1. CAMPUS ANNOUNCEMENTS DATASET
   ========================================== */
/* Each object is one sample announcement.
   `category` is the filter key; `tag` is the human-readable badge shown on a card. */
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
/* Wait until the HTML is parsed before looking for containers and form controls.
   These calls belong to the separate script.js feature set, not the live page. */
document.addEventListener('DOMContentLoaded', () => {
    // Populate the intended announcements region with every sample announcement.
    renderAnnouncements(announcementsData);
    // Restore any study tasks saved in this browser.
    loadSavedTasks();
    // Attach category-filter and task-form handlers.
    setupEventListeners();
});


/* ==========================================
   3. DYNAMIC ANNOUNCEMENTS FILTERING
   ========================================== */
/* Replace the contents of the announcements region with the supplied subset. */
function renderAnnouncements(items) {
    const container = document.getElementById('announcementsContainer');
    // A missing container means this page does not include the announcements UI.
    if (!container) return;

    // Clear old cards before drawing the newly selected result set.
    container.innerHTML = '';

    // Give the user a clear state when a category has no matching announcements.
    if (items.length === 0) {
        container.innerHTML = `<p style="color: #64748b; grid-column: 1/-1;">No announcements found for this category.</p>`;
        return;
    }

    // Turn each data record into a card and append it to the grid.
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        // The current dataset is hard-coded; use text nodes if this later accepts
        // announcement content from an untrusted source.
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
    // Each filter button's data-filter value selects a category or "all".
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Keep only the most recently chosen filter visually active.
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');
            if (category === 'all') {
                // "All" passes the complete source array to the renderer.
                renderAnnouncements(announcementsData);
            } else {
                // Otherwise retain records whose category exactly matches the button.
                const filtered = announcementsData.filter(item => item.category === category);
                renderAnnouncements(filtered);
            }
        });
    });

    // The form is optional; the live index.html currently has no task form.
    const taskForm = document.getElementById('taskForm');
    if (taskForm) {
        taskForm.addEventListener('submit', (e) => {
            // Prevent the browser's normal form navigation/reload.
            e.preventDefault();
            const input = document.getElementById('taskInput');
            // Trim whitespace so blank-only entries are not stored.
            const taskText = input.value.trim();

            if (taskText !== '') {
                // Save first, then clear the field and redraw the persisted list.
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
/* Add a new incomplete task to this browser's saved task array. */
function saveTaskToLocalStorage(taskText) {
    // localStorage stores strings, so parse the JSON array before editing it.
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    tasks.push({ text: taskText, completed: false });
    // Serialize the updated array back to a string for browser storage.
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
}

/* Rebuild the task list from the latest saved array. */
function loadSavedTasks() {
    const taskList = document.getElementById('taskList');
    // Without the matching list element there is nowhere to render tasks.
    if (!taskList) return;

    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    // Replace stale markup so each task reflects its current saved state.
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        // Empty-state message replaces the list until a task is added.
        taskList.innerHTML = `<li style="color: #64748b; font-size: 0.9rem; padding: 0.5rem 0;">No active tasks. Add a reminder below!</li>`;
        return;
    }

    // The array index connects each rendered button to the stored task to update.
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #e2e8f0; font-size: 0.95rem;";
        // These inline handlers require toggleTask/deleteTask to be global.
        // `task.text` is interpolated as HTML here; render it with textContent if
        // tasks can come from untrusted input.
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

// Expose the handler because the generated task buttons use inline onclick attributes.
window.toggleTask = function(index) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    // Flip completion for the selected array entry.
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
    // Re-render so the strike-through style matches the saved value.
    loadSavedTasks();
}

// Expose the delete handler for the generated inline onclick attribute.
window.deleteTask = function(index) {
    let tasks = JSON.parse(localStorage.getItem('chs_student_tasks')) || [];
    // Remove exactly one task at the button's saved array position.
    tasks.splice(index, 1);
    localStorage.setItem('chs_student_tasks', JSON.stringify(tasks));
    loadSavedTasks();
}