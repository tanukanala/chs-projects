document.addEventListener("DOMContentLoaded", () => {
    // --- 1. MENU AND VIEW NAVIGATION ---
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.getElementById("main-menu");
    const navItems = document.querySelectorAll(".nav-item");
    const navTabs = document.querySelectorAll(".nav-item, .logo");
    const views = document.querySelectorAll(".view-container");

    function setMenuOpen(isOpen) {
        menu.hidden = !isOpen;
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {
        setMenuOpen(menu.hidden);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !menu.hidden) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    navTabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = tab.getAttribute("data-target");

            // Hide all views, display the selected target view
            views.forEach(view => view.style.display = "none");
            const targetView = document.getElementById(targetId);
            if (targetView) {
                targetView.style.display = "flex";
            }

            navItems.forEach(item => item.classList.remove("active"));
            if (tab.classList.contains("nav-item")) {
                tab.classList.add("active");
            }

            setMenuOpen(false);

            // If switching to calendar view, refresh the history list
            if (targetId === "calendar-view") {
                loadCalendarHistory();
            }
        });
    });

    // --- 2. DAILY CHECK-IN FORM SUBMISSION ---
    const form = document.getElementById("dailyForm");
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const selectedEmotion = form.querySelector('input[name="emotion"]:checked');
            const emotion = selectedEmotion ? selectedEmotion.value : "";
            const gratitude = document.getElementById("gratitude").value.trim();
            const recognition = document.getElementById("recognition").value.trim();
            const flow = document.getElementById("flow").value.trim();
            const screenFree = document.getElementById("screenFree").checked;
            const resetNote = document.getElementById("resetNote").value.trim();

            // Validate mandatory reflections
            if (!emotion || !gratitude || !recognition || !flow) {
                alert("Please choose your current emotion and fill out the gratitude, human connection, and flow state fields before saving!");
                return;
            }

            const now = new Date();
            const rawDate = now.toISOString().split("T")[0]; // YYYY-MM-DD for filtering
            const dateFormatted = now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

            const newEntry = {
                rawDate,
                dateFormatted,
                emotion,
                gratitude,
                recognition,
                flow,
                screenFree,
                resetNote: resetNote || "None recorded"
            };

            // Save to browser localStorage
            const entries = JSON.parse(localStorage.getItem("happiologyEntries")) || [];
            entries.unshift(newEntry);
            localStorage.setItem("happiologyEntries", JSON.stringify(entries));

            alert("✨ Success! Your daily well-being check-in has been saved.");
            form.reset();
        });
    }

    // --- 3. CALENDAR & DATE INSPECTION LOGIC ---
    const calendarFilter = document.getElementById("calendarFilter");
    const showAllBtn = document.getElementById("showAllBtn");

    function loadCalendarHistory(filterDate = null) {
        const historyList = document.getElementById("calendarHistoryList");
        if (!historyList) return;

        historyList.innerHTML = "";
        const entries = JSON.parse(localStorage.getItem("happiologyEntries")) || [];

        if (entries.length === 0) {
            historyList.innerHTML = `<p style="color: var(--text-muted); font-size: 0.95rem; text-align: center; padding: 20px;">No check-ins saved yet. Complete today's check-in on the Daily Tracker tab!</p>`;
            return;
        }

        // Filter entries if a specific date is chosen
        const filteredEntries = filterDate 
            ? entries.filter(entry => entry.rawDate === filterDate)
            : entries;

        if (filteredEntries.length === 0) {
            historyList.innerHTML = `<p style="color: var(--text-muted); font-size: 0.95rem; text-align: center; padding: 20px;">No entries found for this specific date.</p>`;
            return;
        }

        // Render each entry as a card
        filteredEntries.forEach((entry) => {
            const card = document.createElement("div");
            card.style.backgroundColor = "#f8fafc";
            card.style.border = "1px solid var(--accent-border)";
            card.style.borderRadius = "8px";
            card.style.padding = "15px";
            card.style.fontSize = "0.95rem";
            
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-weight: 700; color: var(--text-main);">
                    <span>📅 ${entry.dateFormatted}</span>
                    <span style="color: #0284c7;">Screen-Free: ${entry.screenFree ? "Yes 🌿" : "No 💻"}</span>
                </div>
                <p style="margin-bottom: 5px;"><strong>Current emotion:</strong> ${entry.emotion ? escapeHTML(entry.emotion) : "Not recorded"}</p>
                <p style="margin-bottom: 5px;"><strong>Gratitude:</strong> ${escapeHTML(entry.gratitude)}</p>
                <p style="margin-bottom: 5px;"><strong>Human Connection:</strong> ${escapeHTML(entry.recognition)}</p>
                <p style="margin-bottom: 5px;"><strong>Flow State:</strong> ${escapeHTML(entry.flow)}</p>
                <p><strong>Offline Reset:</strong> ${escapeHTML(entry.resetNote)}</p>
            `;
            historyList.appendChild(card);
        });
    }

    if (calendarFilter) {
        calendarFilter.addEventListener("change", (e) => {
            loadCalendarHistory(e.target.value);
        });
    }

    if (showAllBtn) {
        showAllBtn.addEventListener("click", () => {
            if (calendarFilter) calendarFilter.value = "";
            loadCalendarHistory();
        });
    }

    // --- 4. SECURITY UTILITY ---
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }
});