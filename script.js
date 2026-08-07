// ==========================================
// NICOSMP MEDIA HUB - FEED & PUBLISHER CORE
// ==========================================

// Loads media posts out of local storage history loop arrays
function loadMediaFeed() {
    const feedContainer = document.getElementById('media-feed');
    if (!feedContainer) return;

    let posts = JSON.parse(localStorage.getItem('nicosmp_media_posts') || '[]');
    feedContainer.innerHTML = '';

    if (posts.length === 0) {
        feedContainer.innerHTML = `
            <div class="empty-feed-box" style="grid-column: 1 / -1;">
                <h3>🎬 NO MEDIA POSTS YET</h3>
                <p style="margin-top: 8px;">Check back soon for new NicoSMP Shorts, videos, and creator highlights!</p>
            </div>
        `;
        return;
    }

    posts.forEach(post => {
        const card = document.createElement('article');
        card.className = 'post-card';

        let videoBtnHTML = '';
        if (post.url && post.url.startsWith('http')) {
            videoBtnHTML = `<a href="${post.url}" target="_blank" class="brutal-btn full-width">Watch Video ↗</a>`;
        }

        card.innerHTML = `
            <div class="post-meta">
                <span class="post-author">🎥 ${post.creator}</span>
                <span>${post.date}</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.desc}</p>
            ${videoBtnHTML}
        `;

        feedContainer.appendChild(card);
    });
}

// Handles administrative media dashboard submissions with password gatekeeper
function setupMediaAdmin() {
    const form = document.getElementById('media-post-form');
    const clearBtn = document.getElementById('clear-media-posts');
    const adminPanel = document.getElementById('media-admin-panel');
    const secretTrigger = document.getElementById('secret-admin-btn');

    if (secretTrigger && adminPanel) {
        secretTrigger.addEventListener('click', () => {
            // Close panel without prompt if it's already visible
            if (!adminPanel.classList.contains('hidden')) {
                adminPanel.classList.add('hidden');
                return;
            }

            const pass = prompt("Enter Admin Password:");
            if (pass === "NicoSMP2026") {
                adminPanel.classList.remove('hidden');
                adminPanel.scrollIntoView({ behavior: 'smooth' });
            } else if (pass !== null) {
                alert("Access Denied: Incorrect Password!");
            }
        });
    }

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('post-title').value;
        const creator = document.getElementById('post-creator').value;
        const url = document.getElementById('post-url').value;
        const desc = document.getElementById('post-desc').value;

        const rawDate = new Date();
        const formattedDate = rawDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

        const newPost = { title, creator, url, desc, date: formattedDate };

        let posts = JSON.parse(localStorage.getItem('nicosmp_media_posts') || '[]');
        posts.unshift(newPost);

        localStorage.setItem('nicosmp_media_posts', JSON.stringify(posts));
        form.reset();

        loadMediaFeed();
        adminPanel.classList.add('hidden');
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to clear all media posts?")) {
                localStorage.removeItem('nicosmp_media_posts');
                loadMediaFeed();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadMediaFeed();
    setupMediaAdmin();
});
