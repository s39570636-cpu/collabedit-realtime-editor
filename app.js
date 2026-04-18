// CollabEdit Application Logic
document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const editor = document.getElementById('editor');
    const docTitle = document.getElementById('doc-title');
    const saveStatus = document.getElementById('save-status');
    const wordCount = document.getElementById('word-count');
    const collabAvatars = document.getElementById('collab-avatars');
    const userList = document.getElementById('user-list');
    const activityFeed = document.getElementById('activity-feed');
    const versionList = document.getElementById('version-list');
    const wsOps = document.getElementById('ws-ops');
    const crdtLog = document.getElementById('crdt-log');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');
    
    // Mock Users
    const users = [
        { id: 'u1', name: 'Ashish (You)', color: '#3b82f6', initials: 'AS' },
        { id: 'u2', name: 'Sarah Chen', color: '#10b981', initials: 'SC' },
        { id: 'u3', name: 'Mike Ross', color: '#f59e0b', initials: 'MR' }
    ];

    let opsCount = 0;

    // Initialize Users
    function initUsers() {
        collabAvatars.innerHTML = '';
        userList.innerHTML = '';
        users.forEach(user => {
            // Topbar avatar
            const avatar = document.createElement('div');
            avatar.className = 'collab-avatar';
            avatar.style.backgroundColor = user.color;
            avatar.textContent = user.initials;
            avatar.title = user.name;
            collabAvatars.appendChild(avatar);

            // Right panel user list
            const userItem = document.createElement('div');
            userItem.className = 'user-item';
            userItem.innerHTML = `
                <div class="user-dot ${user.id !== 'u1' ? 'editing' : ''}" style="background-color: ${user.color}; box-shadow: 0 0 6px ${user.color}"></div>
                <div>
                    <div class="user-name">${user.name}</div>
                    <div class="user-action">${user.id === 'u1' ? 'Viewing' : 'Typing...'}</div>
                </div>
            `;
            userList.appendChild(userItem);
        });
    }

    // Update word count
    function updateWordCount() {
        const text = editor.innerText || '';
        const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
        wordCount.textContent = `${words} words`;
    }

    // Mock CRDT Log
    function addCrdtLog(type, content) {
        opsCount++;
        wsOps.textContent = opsCount;
        
        const logItem = document.createElement('div');
        logItem.className = `crdt-op ${type}`;
        logItem.textContent = `[${type.toUpperCase()}] sys.crdt: ${content}`;
        crdtLog.prepend(logItem);
        
        if (crdtLog.children.length > 20) {
            crdtLog.removeChild(crdtLog.lastChild);
        }
    }

    // Chat functionality
    function addChatMessage(author, text, isMine = false) {
        const msg = document.createElement('div');
        msg.className = `chat-msg ${isMine ? 'mine' : 'other'}`;
        msg.innerHTML = `
            <div class="msg-author">${author}</div>
            <div class="msg-text">${text}</div>
            <div class="msg-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
        `;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chatSend.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text) {
            addChatMessage('Ashish (You)', text, true);
            chatInput.value = '';
            
            // Auto reply mock
            setTimeout(() => {
                addChatMessage('Sarah Chen', 'Looks good to me!', false);
            }, 2000);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') chatSend.click();
    });

    // Editor Event Listeners
    editor.addEventListener('input', () => {
        updateWordCount();
        saveStatus.textContent = 'Saving...';
        addCrdtLog('insert', 'char_added_at_cursor');
        
        setTimeout(() => {
            saveStatus.textContent = 'All changes saved';
        }, 800);
    });

    // Toolbar formatting
    document.getElementById('btn-bold').addEventListener('click', () => document.execCommand('bold', false, null));
    document.getElementById('btn-italic').addEventListener('click', () => document.execCommand('italic', false, null));
    document.getElementById('btn-underline').addEventListener('click', () => document.execCommand('underline', false, null));

    // Share Modal
    const shareBtn = document.getElementById('btn-share');
    const shareModal = document.getElementById('share-modal');
    const modalClose = document.getElementById('modal-close');
    
    shareBtn.addEventListener('click', () => shareModal.style.display = 'flex');
    modalClose.addEventListener('click', () => shareModal.style.display = 'none');

    // Init
    initUsers();
    updateWordCount();
    
    // Simulate incoming changes
    setInterval(() => {
        if (Math.random() > 0.7) {
            addCrdtLog('retain', 'sync_idx_updated');
        }
    }, 3000);

    // Initial Chat
    addChatMessage('Sarah Chen', 'Hey! Let me know when you start drafting the document.', false);
});
