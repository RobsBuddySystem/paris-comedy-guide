// ========================================
// English Comedy Paris — App Logic
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    renderShows();
    renderCalendar();
    renderVenues();
    initFilters();
});

// ---- Nav ----
function initNav() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        links.classList.toggle('open');
        toggle.classList.toggle('open');
    });

    // Close on link click (mobile)
    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            links.classList.remove('open');
            toggle.classList.remove('open');
        });
    });

    // Sticky nav shadow
    window.addEventListener('scroll', () => {
        document.getElementById('nav')?.classList.toggle('scrolled', window.scrollY > 20);
    });
}

// ---- Shows ----
function renderShows(filter = 'all') {
    const grid = document.getElementById('showsGrid');
    if (!grid) return;

    const filtered = filter === 'all' ? SHOWS : SHOWS.filter(s => s.type === filter);

    grid.innerHTML = filtered.map(show => {
        const venue = VENUES.find(v => v.id === show.venue);
        const typeClass = `type-${show.type}`;
        const typeLabel = show.type === 'standup' ? 'Stand-Up' : show.type === 'openmic' ? 'Open Mic' : 'Improv';

        return `
        <article class="show-card" data-type="${show.type}">
            <div class="show-card-img" style="background: linear-gradient(135deg, ${getShowGradient(show.type)});">
                ${show.emoji}
            </div>
            <div class="show-card-body">
                <span class="show-card-type ${typeClass}">${typeLabel}</span>
                <h3 class="show-card-title">${show.name}</h3>
                <p class="show-card-venue">${venue?.name || ''} · ${venue?.neighborhood || ''}</p>
                <p class="show-card-time">Every ${show.day} at ${show.time}</p>
                <p class="show-card-desc">${show.description}</p>
                <div class="show-card-footer">
                    <span class="show-card-price">${show.price}</span>
                    <a href="${show.bookingUrl}" target="_blank" class="show-card-link">Book →</a>
                </div>
            </div>
        </article>`;
    }).join('');
}

function getShowGradient(type) {
    switch (type) {
        case 'standup': return '#1a0f0a, #2a1510';
        case 'openmic': return '#0a1a0f, #102a15';
        case 'improv': return '#150a1a, #1f102a';
        default: return '#1a1a2e, #12121f';
    }
}

// ---- Filters ----
function initFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderShows(btn.dataset.filter);
        });
    });
}

// ---- Calendar ----
function renderCalendar() {
    const grid = document.getElementById('calendarGrid');
    if (!grid) return;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    // April 2026 starts on Wednesday (day index 3 in Mon-start week)
    const firstDayOffset = 2; // 0=Mon, 1=Tue, 2=Wed
    const daysInMonth = 30;

    let html = days.map(d => `<div class="cal-header">${d}</div>`).join('');

    // Empty cells before April 1
    for (let i = 0; i < firstDayOffset; i++) {
        html += '<div class="cal-day empty"></div>';
    }

    const today = new Date();
    const isCurrentMonth = today.getFullYear() === 2026 && today.getMonth() === 3;

    for (let day = 1; day <= daysInMonth; day++) {
        const dayEvents = APRIL_2026.filter(e => e.day === day);
        const isToday = isCurrentMonth && today.getDate() === day;

        html += `<div class="cal-day${isToday ? ' today' : ''}" data-day="${day}">
            <span class="cal-day-num">${day}</span>
            <div class="cal-day-dots">
                ${dayEvents.map(e =>
                    `<span class="cal-dot dot-${e.type}" title="${e.shortName} · ${e.time}" data-show="${e.showId}"></span>`
                ).join('')}
            </div>
        </div>`;
    }

    grid.innerHTML = html;

    // Dot click → scroll to shows
    grid.querySelectorAll('.cal-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            const showId = dot.dataset.show;
            const show = SHOWS.find(s => s.id === showId);
            if (show) {
                // Filter to show type and scroll
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.classList.toggle('active', b.dataset.filter === show.type);
                });
                renderShows(show.type);
                document.getElementById('shows')?.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Day click tooltip
    grid.querySelectorAll('.cal-day:not(.empty)').forEach(cell => {
        cell.addEventListener('click', () => {
            // Remove existing tooltips
            grid.querySelectorAll('.cal-tooltip').forEach(t => t.remove());

            const day = parseInt(cell.dataset.day);
            const dayEvents = APRIL_2026.filter(e => e.day === day);
            if (dayEvents.length === 0) return;

            const tooltip = document.createElement('div');
            tooltip.className = 'cal-tooltip';
            tooltip.innerHTML = dayEvents.map(e =>
                `<div>${e.emoji} <strong>${e.shortName}</strong> · ${e.time} · ${e.venue}</div>`
            ).join('');
            cell.appendChild(tooltip);

            // Auto-remove after 3s
            setTimeout(() => tooltip.remove(), 3000);
        });
    });
}

// ---- Venues / Map ----
function renderVenues() {
    const pinsContainer = document.getElementById('venuePins');
    const listContainer = document.getElementById('venuesList');
    if (!pinsContainer || !listContainer) return;

    // Render pins on map
    pinsContainer.innerHTML = VENUES.map((venue, i) => {
        const showsAtVenue = SHOWS.filter(s => s.venue === venue.id);
        return `
        <div class="venue-pin" style="left: ${venue.mapX}%; top: ${venue.mapY}%;">
            <span>${i + 1}</span>
            <div class="venue-pin-tooltip">
                <strong>${venue.name}</strong><br>
                ${showsAtVenue.map(s => `${s.emoji} ${s.shortName} · ${s.day}`).join('<br>')}
            </div>
        </div>`;
    }).join('');

    // Render venue cards
    listContainer.innerHTML = VENUES.map((venue, i) => {
        const showsAtVenue = SHOWS.filter(s => s.venue === venue.id);
        return `
        <div class="venue-card">
            <div class="venue-card-name">${i + 1}. ${venue.name}</div>
            <div class="venue-card-addr">📍 ${venue.address}</div>
            <div class="venue-card-shows">
                ${showsAtVenue.map(s => `${s.emoji} ${s.shortName} — ${s.day} ${s.time}`).join(' · ')}
                ${showsAtVenue.length === 0 ? '<span style="color:var(--text-muted)">No listed shows yet</span>' : ''}
            </div>
        </div>`;
    }).join('');
}
