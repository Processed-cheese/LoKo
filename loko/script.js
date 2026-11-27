document.addEventListener('DOMContentLoaded', function () {

    // ===== PAGE NAVIGATION =====
    const navLinks = document.querySelectorAll('.nav-link, .logo, .header-right a');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const pageId = this.dataset.page;
            if (!pageId) return;
            showPage(pageId);
        });
    });

    function showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

        // Show target
        const target = document.getElementById('page-' + pageId);
        if (target) target.classList.add('active');

        // Update sidebar
        document.querySelectorAll('.sidebar .nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) link.classList.add('active');
        });

        // Update header profile link style
        const profileLink = document.querySelector('.header-right .profile-link');
        if (profileLink) {
            profileLink.style.color = pageId === 'profile' ? '#6c5ce7' : '#2d3436';
        }

        // Reset tabs to first on page switch
        resetTabs(pageId);

        window.scrollTo(0, 0);
    }

    // ===== TAB SWITCHING (generic) =====
    document.querySelectorAll('.tab-link').forEach(tab => {
        tab.addEventListener('click', function (e) {
            e.preventDefault();
            const tabId = this.dataset.tab;
            if (!tabId) return;

            const page = this.closest('.page');
            if (!page) return;

            // Deactivate siblings in same tabs-row
            const tabsRow = this.closest('.tabs-row, .settings-tabs');
            if (tabsRow) {
                tabsRow.querySelectorAll('.tab-link').forEach(t => t.classList.remove('active'));
            }
            this.classList.add('active');

            handleTab(tabId, page);
        });
    });

    function handleTab(tabId, page) {
        // --- Settings tabs ---
        if (tabId.startsWith('settings-')) {
            page.querySelectorAll('.settings-section').forEach(s => s.classList.remove('active'));
            const section = document.getElementById(tabId);
            if (section) section.classList.add('active');
            return;
        }

        // --- Friends tabs ---
        if (tabId === 'all-friends' || tabId === 'requests-friends' || tabId === 'search-friends') {
            const requests = page.querySelector('#friends-requests');
            const list = page.querySelector('#friends-list');

            if (tabId === 'requests-friends') {
                if (requests) requests.classList.add('visible');
                if (list) list.classList.remove('visible');
            } else {
                if (requests) requests.classList.remove('visible');
                if (list) list.classList.add('visible');
            }
            return;
        }

        // --- Messages tabs ---
        if (tabId === 'all-msgs' || tabId === 'unread-msgs') {
            // Just visual tab switch, no content change needed for mockup
            return;
        }

        // --- Communities tabs ---
        if (tabId === 'my-communities' || tabId === 'recommended-communities') {
            // Visual tab switch
            return;
        }

        // --- Saved tabs ---
        if (tabId === 'all-saved' || tabId === 'ideas-saved' || tabId === 'weekend-saved') {
            // Visual tab switch
            return;
        }
    }

    function resetTabs(pageId) {
        const page = document.getElementById('page-' + pageId);
        if (!page) return;

        // Settings
        if (pageId === 'settings') {
            page.querySelectorAll('.settings-tabs .tab-link').forEach((t, i) => {
                t.classList.toggle('active', i === 0);
            });
            page.querySelectorAll('.settings-section').forEach((s, i) => {
                s.classList.toggle('active', i === 0);
            });
        }

        // Friends
        if (pageId === 'friends') {
            page.querySelectorAll('.tabs-row:first-of-type .tab-link').forEach((t, i) => {
                t.classList.toggle('active', i === 0);
            });
            const requests = page.querySelector('#friends-requests');
            const list = page.querySelector('#friends-list');
            if (requests) requests.classList.remove('visible');
            if (list) list.classList.add('visible');
        }
    }

    // ===== DIALOG SWITCHING (Messages) =====
    document.querySelectorAll('.dialog-item').forEach(item => {
        item.addEventListener('click', function () {
            const dialogId = this.dataset.dialog;
            if (!dialogId) return;

            // Highlight active dialog
            document.querySelectorAll('.dialog-item').forEach(d => d.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding chat
            document.querySelectorAll('.chat-panel').forEach(c => c.classList.add('hidden'));
            const chat = document.getElementById('chat-' + dialogId);
            if (chat) chat.classList.remove('hidden');
        });
    });

    // ===== FRIEND REQUEST BUTTONS =====
    document.querySelectorAll('.btn-accept').forEach(btn => {
        btn.addEventListener('click', function () {
            const item = this.closest('.friend-request-item');
            if (item) {
                item.style.opacity = '0.4';
                this.textContent = 'Принято';
                this.disabled = true;
                const decline = item.querySelector('.btn-decline');
                if (decline) { decline.disabled = true; decline.style.opacity = '0.4'; }
            }
        });
    });

    document.querySelectorAll('.btn-decline').forEach(btn => {
        btn.addEventListener('click', function () {
            const item = this.closest('.friend-request-item');
            if (item) {
                item.style.opacity = '0.4';
                this.textContent = 'Отклонено';
                this.disabled = true;
                const accept = item.querySelector('.btn-accept');
                if (accept) { accept.disabled = true; accept.style.opacity = '0.4'; }
            }
        });
    });

    // ===== COMMUNITY JOIN BUTTON =====
    document.querySelectorAll('.btn-join').forEach(btn => {
        btn.addEventListener('click', function () {
            this.textContent = 'Вы подписаны';
            this.classList.remove('btn-join');
            this.classList.add('btn-subscribed');
        });
    });

    // ===== SEND MESSAGE =====
    document.querySelectorAll('.btn-send').forEach(btn => {
        btn.addEventListener('click', function () {
            const chatPanel = this.closest('.chat-panel');
            const textarea = chatPanel.querySelector('textarea');
            const text = textarea.value.trim();
            if (!text) return;

            const messagesContainer = chatPanel.querySelector('.chat-messages');
            const now = new Date();
            const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

            const msgDiv = document.createElement('div');
            msgDiv.className = 'message outgoing';
            msgDiv.innerHTML = `
                <div class="message-bubble">${text}</div>
                <div class="message-time">${timeStr}</div>
            `;
            messagesContainer.appendChild(msgDiv);
            textarea.value = '';
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        });
    });

    // Initialize first settings section visible
    const firstSettings = document.querySelector('#settings-basic');
    if (firstSettings) firstSettings.classList.add('active');

    // Initialize friends list visible
    const firstFriendsList = document.querySelector('#friends-list');
    if (firstFriendsList) firstFriendsList.classList.add('visible');
});