/**
 * ============================================
 * DropMail - Temporary Email Generator
 * "Drop it when you're done"
 * ============================================
 * 
 * @description Modern temporary email application with liquid glass UI
 * @author Hallu Dodamani
 * @copyright © 2025 Hallu Dodamani. All Rights Reserved.
 * @version 1.0.0
 * @license MIT
 * 
 * ============================================
 */

// === STATE MANAGEMENT ===
const state = {
    currentEmail: null,
    password: null,
    token: null,
    accountId: null,
    messages: [],
    timerSeconds: 600,
    timerMax: 600,
    isDarkMode: false,
    isLoading: false,
    inboxPolling: null,
    timerInterval: null
};

// === CONFIGURATION ===
const CONFIG = {
    API_BASE: 'https://api.mail.tm',
    INBOX_REFRESH_INTERVAL: 10000,
    TOAST_DURATION: 3500,
    TIMER_INITIAL: 600
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function randomString(length = 10) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result + Date.now().toString(36).slice(-4);
}

function formatTimer(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function formatDate(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diff = now - date;

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;

    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function sanitizeHTML(html) {
    if (!html) return '';
    return html
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
        .replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, '')
        .replace(/on\w+="[^"]*"/gi, '')
        .replace(/on\w+='[^']*'/gi, '');
}

async function fetchWithTimeout(url, options = {}, timeout = 10000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });
        clearTimeout(id);
        return response;
    } catch (error) {
        clearTimeout(id);
        throw error;
    }
}

// ============================================
// THEME MANAGEMENT
// ============================================

function initTheme() {
    const savedTheme = localStorage.getItem('ar-tempmail-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    state.isDarkMode = savedTheme === 'dark' || (!savedTheme && prefersDark);

    if (state.isDarkMode) {
        document.documentElement.classList.add('dark');
    }
}

function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('ar-tempmail-theme', state.isDarkMode ? 'dark' : 'light');

    // Subtle haptic feedback on mobile
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

// ============================================
// SPLASH SCREEN
// ============================================

async function showSplash() {
    const messages = [
        'Initializing secure connection...',
        'Fetching available domains...',
        'Creating your email address...',
        'Setting up inbox...',
        'Almost ready! 🚀'
    ];

    const loader = document.querySelector('.splash-loader-bar');
    const statusText = document.getElementById('splash-status');

    for (let i = 0; i <= 5; i++) {
        const progress = (i / 5) * 100;
        loader.style.width = `${progress}%`;

        if (i < messages.length) {
            statusText.textContent = messages[i];
        }

        await new Promise(resolve => setTimeout(resolve, 350));
    }
}

function hideSplash() {
    const splash = document.getElementById('splash');
    splash.style.opacity = '0';
    splash.style.transition = 'opacity 0.5s ease-out';

    setTimeout(() => {
        splash.style.display = 'none';
        document.getElementById('app').classList.remove('hidden');
    }, 500);
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');

    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${escapeHTML(message)}</span>
    `;

    container.appendChild(toast);

    // Haptic feedback on mobile
    if (navigator.vibrate && (type === 'success' || type === 'error')) {
        navigator.vibrate(type === 'error' ? [50, 50, 50] : 30);
    }

    setTimeout(() => {
        toast.classList.add('exit');
        setTimeout(() => toast.remove(), 300);
    }, CONFIG.TOAST_DURATION);
}

// ============================================
// MAIL.TM API FUNCTIONS
// ============================================

async function getDomains() {
    try {
        const response = await fetchWithTimeout(`${CONFIG.API_BASE}/domains`);
        if (!response.ok) throw new Error('Failed to fetch domains');
        const data = await response.json();
        return data['hydra:member'];
    } catch (error) {
        console.error('Error fetching domains:', error);
        throw error;
    }
}

async function createAccount(address, password) {
    try {
        const response = await fetchWithTimeout(`${CONFIG.API_BASE}/accounts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address, password })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to create account');
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating account:', error);
        throw error;
    }
}

async function getToken(address, password) {
    try {
        const response = await fetchWithTimeout(`${CONFIG.API_BASE}/token`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address, password })
        });

        if (!response.ok) throw new Error('Failed to get token');

        const data = await response.json();
        return data.token;
    } catch (error) {
        console.error('Error getting token:', error);
        throw error;
    }
}

async function getMessages() {
    if (!state.token) return [];

    try {
        const response = await fetchWithTimeout(`${CONFIG.API_BASE}/messages`, {
            headers: { 'Authorization': `Bearer ${state.token}` }
        });

        if (!response.ok) {
            if (response.status === 401) {
                showToast('Session expired, generating new email...', 'warning');
                await generateNewEmail();
                return [];
            }
            throw new Error('Failed to fetch messages');
        }

        const data = await response.json();
        return data['hydra:member'] || [];
    } catch (error) {
        console.error('Error fetching messages:', error);
        return [];
    }
}

async function getMessage(id) {
    if (!state.token) return null;

    try {
        const response = await fetchWithTimeout(`${CONFIG.API_BASE}/messages/${id}`, {
            headers: { 'Authorization': `Bearer ${state.token}` }
        });

        if (!response.ok) throw new Error('Failed to fetch message');

        return await response.json();
    } catch (error) {
        console.error('Error fetching message:', error);
        throw error;
    }
}

async function deleteAccount() {
    if (!state.token || !state.accountId) return;

    try {
        await fetchWithTimeout(`${CONFIG.API_BASE}/accounts/${state.accountId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${state.token}` }
        });
    } catch (error) {
        console.error('Error deleting account:', error);
    }
}

// ============================================
// EMAIL GENERATION
// ============================================

async function generateNewEmail() {
    const btn = document.getElementById('new-email-btn');
    const emailDisplay = document.getElementById('email-display');

    btn.disabled = true;
    btn.innerHTML = `
        <svg class="animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="32"/>
        </svg>
        <span>Generating...</span>
    `;
    emailDisplay.value = 'generating...';

    try {
        const domains = await getDomains();
        if (!domains || domains.length === 0) {
            throw new Error('No domains available');
        }

        const domain = domains[Math.floor(Math.random() * domains.length)].domain;
        const username = randomString(8);
        const address = `${username}@${domain}`;
        const password = randomString(16);

        const account = await createAccount(address, password);
        const token = await getToken(address, password);

        state.currentEmail = address;
        state.password = password;
        state.token = token;
        state.accountId = account.id;
        state.messages = [];
        state.timerSeconds = CONFIG.TIMER_INITIAL;
        state.timerMax = CONFIG.TIMER_INITIAL;

        emailDisplay.value = address;
        updateInboxUI();
        startInboxPolling();
        updateTimerUI();

        showToast('New email generated successfully!', 'success');

    } catch (error) {
        console.error('Error generating email:', error);
        emailDisplay.value = 'Error - Click to retry';
        showToast('Failed to generate email. Please try again.', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 5v14M5 12h14"/>
            </svg>
            <span>New Email</span>
        `;
    }
}

// ============================================
// INBOX MANAGEMENT
// ============================================

async function checkInbox() {
    try {
        const messages = await getMessages();

        const newMessages = messages.filter(msg =>
            !state.messages.find(m => m.id === msg.id)
        );

        if (newMessages.length > 0) {
            showToast(`${newMessages.length} new email${newMessages.length > 1 ? 's' : ''} received!`, 'success');
        }

        state.messages = messages;
        updateInboxUI();

    } catch (error) {
        console.error('Error checking inbox:', error);
    }
}

function updateInboxUI() {
    const content = document.getElementById('inbox-content');
    const count = document.getElementById('inbox-count');

    count.textContent = state.messages.length;

    if (state.messages.length === 0) {
        content.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📭</div>
                <div class="empty-title">No emails yet</div>
                <div class="empty-text">Emails will appear here automatically</div>
            </div>
        `;
    } else {
        const sorted = [...state.messages].sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );

        content.innerHTML = sorted.map(msg => `
            <div class="email-item" data-id="${msg.id}">
                <div class="email-item-header">
                    <div class="email-item-from">${escapeHTML(msg.from?.address || 'Unknown Sender')}</div>
                    <div class="email-item-time">${formatDate(msg.createdAt)}</div>
                </div>
                <div class="email-item-subject">${escapeHTML(msg.subject || 'No Subject')}</div>
                <div class="email-item-preview">${escapeHTML(msg.intro || 'No preview available')}</div>
            </div>
        `).join('');

        content.querySelectorAll('.email-item').forEach(item => {
            item.addEventListener('click', () => {
                openEmailDetail(item.dataset.id);
            });
        });
    }
}

function startInboxPolling() {
    if (state.inboxPolling) {
        clearInterval(state.inboxPolling);
    }

    state.inboxPolling = setInterval(checkInbox, CONFIG.INBOX_REFRESH_INTERVAL);
}

// ============================================
// EMAIL DETAIL MODAL
// ============================================

async function openEmailDetail(messageId) {
    const modal = document.getElementById('email-modal');
    const body = document.getElementById('modal-body');

    body.innerHTML = '<div class="skeleton" style="height: 300px;"></div>';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    try {
        const message = await getMessage(messageId);

        if (!message) {
            throw new Error('Message not found');
        }

        const from = message.from?.address || 'Unknown';
        const subject = message.subject || 'No Subject';
        const date = message.createdAt;
        const htmlContent = message.html?.[0] || message.text || 'No content';

        body.innerHTML = `
            <div style="margin-bottom: var(--space-4);">
                <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">
                    ${escapeHTML(subject)}
                </h2>
                <div style="display: flex; flex-wrap: wrap; gap: var(--space-3); font-size: 0.875rem;">
                    <span style="font-weight: 600; color: var(--text-secondary);">${escapeHTML(from)}</span>
                    <span style="color: var(--text-muted); font-family: var(--font-mono);">${formatDate(date)}</span>
                </div>
            </div>
            <div style="padding-top: var(--space-4); border-top: 1px solid var(--border); line-height: 1.7; color: var(--text-secondary);">
                ${sanitizeHTML(htmlContent)}
            </div>
        `;

    } catch (error) {
        console.error('Error loading email:', error);
        showToast('Failed to load email details', 'error');
        closeEmailDetail();
    }
}

function closeEmailDetail() {
    const modal = document.getElementById('email-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// ============================================
// TIMER MANAGEMENT
// ============================================

function startTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
    }

    state.timerInterval = setInterval(() => {
        if (state.timerSeconds > 0) {
            state.timerSeconds--;
            updateTimerUI();

            if (state.timerSeconds === 60) {
                showToast('Only 1 minute remaining!', 'warning');
            }

            if (state.timerSeconds === 0) {
                showToast('Email session expired. Generate a new one!', 'error');
            }
        } else {
            clearInterval(state.timerInterval);
        }
    }, 1000);
}

function updateTimerUI() {
    const display = document.getElementById('timer-display');
    const progress = document.getElementById('timer-progress');

    display.textContent = formatTimer(state.timerSeconds);

    // Update circular progress (283 is the circumference of the circle)
    const dashOffset = 283 * (1 - state.timerSeconds / state.timerMax);
    if (progress) {
        progress.style.strokeDashoffset = dashOffset;

        // Change color based on time remaining
        if (state.timerSeconds <= 60) {
            progress.style.stroke = 'var(--error)';
        } else if (state.timerSeconds <= 180) {
            progress.style.stroke = 'var(--warning)';
        } else {
            progress.style.stroke = 'url(#timerGradient)';
        }
    }
}

function extendTimer() {
    state.timerSeconds += 600;
    state.timerMax = Math.max(state.timerMax, state.timerSeconds);
    updateTimerUI();
    showToast('Extended by 10 minutes!', 'success');
}

// ============================================
// CLIPBOARD FUNCTIONS
// ============================================

async function copyToClipboard() {
    if (!state.currentEmail) return;

    try {
        await navigator.clipboard.writeText(state.currentEmail);
        showToast('Email copied to clipboard!', 'success');

        const btn = document.getElementById('copy-btn');
        btn.classList.add('copied');

        setTimeout(() => btn.classList.remove('copied'), 2000);

    } catch (error) {
        // Fallback for older browsers
        const input = document.getElementById('email-display');
        input.select();
        document.execCommand('copy');
        showToast('Email copied to clipboard!', 'success');
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

function initEventListeners() {
    // Theme toggle
    document.getElementById('theme-btn').addEventListener('click', toggleTheme);

    // Copy button
    document.getElementById('copy-btn').addEventListener('click', copyToClipboard);

    // New email button
    document.getElementById('new-email-btn').addEventListener('click', generateNewEmail);

    // Delete email button
    document.getElementById('delete-email-btn').addEventListener('click', async () => {
        if (confirm('Delete current email and generate a new one?')) {
            await deleteAccount();
            await generateNewEmail();
        }
    });

    // Extend timer button
    document.getElementById('extend-btn').addEventListener('click', extendTimer);

    // Refresh inbox button
    document.getElementById('refresh-btn').addEventListener('click', async () => {
        const btn = document.getElementById('refresh-btn');
        btn.querySelector('svg').classList.add('animate-spin');
        await checkInbox();
        setTimeout(() => {
            btn.querySelector('svg').classList.remove('animate-spin');
        }, 500);
        showToast('Inbox refreshed!', 'success');
    });

    // FAB button
    document.getElementById('fab-btn').addEventListener('click', generateNewEmail);

    // Modal close button
    document.getElementById('modal-close-btn').addEventListener('click', closeEmailDetail);

    // Close modal on backdrop click
    document.getElementById('email-modal').addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-backdrop')) {
            closeEmailDetail();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Escape to close modal
        if (e.key === 'Escape' && !document.getElementById('email-modal').classList.contains('hidden')) {
            closeEmailDetail();
        }

        // Skip if typing in input
        if (e.target.matches('input, textarea')) return;

        // R to refresh
        if (e.key === 'r' || e.key === 'R') {
            e.preventDefault();
            document.getElementById('refresh-btn').click();
        }

        // N for new email
        if (e.key === 'n' || e.key === 'N') {
            e.preventDefault();
            generateNewEmail();
        }

        // C to copy
        if (e.key === 'c' || e.key === 'C') {
            e.preventDefault();
            copyToClipboard();
        }
    });

    // Check inbox when tab becomes visible
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && state.token) {
            checkInbox();
        }
    });
}

// ============================================
// SVG GRADIENT DEFINITION
// ============================================

function addSVGDefs() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.innerHTML = `
        <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#6366f1"/>
                <stop offset="100%" style="stop-color:#22d3ee"/>
            </linearGradient>
        </defs>
    `;
    document.body.insertBefore(svg, document.body.firstChild);
}

// ============================================
// INITIALIZATION
// ============================================

async function initApp() {
    // Initialize theme first
    initTheme();

    // Add SVG definitions
    addSVGDefs();

    // Show splash and wait
    await showSplash();

    // Hide splash
    hideSplash();

    // Initialize event listeners
    initEventListeners();

    // Generate first email
    await generateNewEmail();

    // Start timer
    startTimer();
}

// Start the app
initApp();