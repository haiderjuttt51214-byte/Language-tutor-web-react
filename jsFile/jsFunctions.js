/* =========================================================
   jsFunctions.js – All site-wide JavaScript
========================================================= */


/* ── LIVE CLOCK ── */
function updateClock() {
    var el = document.getElementById('live-time');
    if (!el) return;
    var now = new Date();
    el.textContent = now.toLocaleString('en-US', {
        weekday: 'long',
        month:   'long',
        day:     'numeric',
        hour:    '2-digit',
        minute:  '2-digit',
        second:  '2-digit'
    });
}


/* ── ASSIGNMENT TRACKER ── */
function toggleAssign(checkbox) {
    var item = checkbox.closest('.assign-item');
    if (checkbox.checked) {
        item.classList.add('completed');
    } else {
        item.classList.remove('completed');
    }
    var total = document.querySelectorAll('.assign-item').length;
    var done  = document.querySelectorAll('.assign-item.completed').length;
    var el    = document.getElementById('assign-summary');
    if (el) el.textContent = done + ' of ' + total + ' completed';
}


/* ── TOAST NOTIFICATION ── */
var toastTimer = null;
function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove('show');
    }, 3000);
}


/* ── KPI COUNTER ANIMATION ── */
function countUp(id, target, duration) {
    var el = document.getElementById(id);
    if (!el) return;
    var step = target / (duration / 16);
    var current = 0;
    var timer = setInterval(function () {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current);
    }, 16);
}


/* ── INIT ON DOM READY ── */
window.addEventListener('DOMContentLoaded', function () {

    /* Start live clock if present */
    if (document.getElementById('live-time')) {
        setInterval(updateClock, 1000);
        updateClock();
    }

    /* Animate KPI counters if present */
    countUp('kpi-courses',  4,   900);
    countUp('kpi-done',    12,  1200);
    countUp('kpi-hours',   38,  1400);
    countUp('kpi-streak',   7,   700);

});


/* ── MODAL ── */
function openModal(id) {
    var modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
}

function closeModal(id) {
    var modal = document.getElementById(id);
    if (modal) modal.classList.remove('active');
}