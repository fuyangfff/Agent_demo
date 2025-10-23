// 全局变量
let isChatOpen = false;
let isMinimized = false;
let isDragging = false;
let dragOffset = { x: 0, y: 0 };
let hasUnreadMessages = false;

// DOM元素
const floatingButton = document.getElementById('floatingChatButton');
const chatWindow = document.getElementById('chatWindow');
const chatHeader = document.getElementById('chatHeader');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendButton = document.getElementById('sendButton');
const closeBtn = document.getElementById('closeBtn');
const minimizeBtn = document.getElementById('minimizeBtn');
const notificationDot = document.getElementById('notificationDot');
const typingIndicator = document.getElementById('typingIndicator');
const errorMessage = document.getElementById('errorMessage');

// 完整版聊天元素
const fullChatMessages = document.getElementById('fullChatMessages');
const fullChatInput = document.getElementById('fullChatInput');
const fullChatSend = document.getElementById('fullChatSend');

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeChat();
    initializeFullChat();
    initializeNavigation();
});

// 初始化聊天功能
function initializeChat() {
    // 浮动按钮点击事件
    floatingButton.addEventListener('click', toggleChat);
    
    // 关闭按钮
    closeBtn.addEventListener('click', closeChat);
    
    // 最小化按钮
    minimizeBtn.addEventListener('click', toggleMinimize);
    
    // 发送按钮
    sendButton.addEventListener('click', sendMessage);
    
    // 输入框事件
    chatInput.addEventListener('keydown', handleInputKeydown);
    chatInput.addEventListener('input', handleInputChange);
    
    // 拖拽功能
    initializeDrag();
    
    // 自动调整输入框高度
    chatInput.addEventListener('input', autoResizeTextarea);
}

// 初始化完整版聊天
function initializeFullChat() {
    if (fullChatSend) {
        fullChatSend.addEventListener('click', () => sendFullChatMessage());
    }
    
    if (fullChatInput) {
        fullChatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendFullChatMessage();
            }
        });
        
        fullChatInput.addEventListener('input', () => {
            fullChatSend.disabled = !fullChatInput.value.trim();
            autoResizeTextarea(fullChatInput);
        });
    }
}

// 初始化导航
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 切换聊天窗口
function toggleChat() {
    if (isChatOpen) {
        closeChat();
    } else {
        openChat();
    }
}

// 打开聊天窗口
function openChat() {
    isChatOpen = true;
    chatWindow.classList.add('active');
    floatingButton.innerHTML = '<i class="fas fa-times"></i>';
    
    // 清除未读消息提示
    hasUnreadMessages = false;
    notificationDot.style.display = 'none';
    
    // 聚焦输入框
    setTimeout(() => {
        chatInput.focus();
    }, 300);
}

// 关闭聊天窗口
function closeChat() {
    isChatOpen = false;
    isMinimized = false;
    chatWindow.classList.remove('active', 'minimized');
    floatingButton.innerHTML = '<i class="fas fa-comments"></i>';
    floatingButton.classList.remove('pulse');
}

// 切换最小化状态
function toggleMinimize() {
    isMinimized = !isMinimized;
    chatWindow.classList.toggle('minimized', isMinimized);
    
    if (isMinimized) {
        minimizeBtn.innerHTML = '<i class="fas fa-plus"></i>';
    } else {
        minimizeBtn.innerHTML = '<i class="fas fa-minus"></i>';
        setTimeout(() => {
            chatInput.focus();
        }, 100);
    }
}

// 处理输入框按键
function handleInputKeydown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

// 处理输入框变化
function handleInputChange() {
    const hasText = chatInput.value.trim().length > 0;
    sendButton.disabled = !hasText;
    
    // 更新发送按钮图标
    if (hasText) {
        sendButton.innerHTML = '<i class="fas fa-paper-plane"></i>';
    }
}

// 自动调整文本域高度
function autoResizeTextarea(textarea = chatInput) {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 100) + 'px';
}

// 发送消息
function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    // 添加用户消息
    addMessage(message, 'user');
    
    // 清空输入框
    chatInput.value = '';
    chatInput.style.height = 'auto';
    sendButton.disabled = true;
    
    // 显示加载状态
    sendButton.classList.add('loading');
    sendButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    // 滚动到底部
    scrollToBottom();
    
    // 模拟AI回复
    setTimeout(() => {
        simulateAIResponse(message);
    }, 1000 + Math.random() * 2000);
}

// 发送完整版聊天消息
function sendFullChatMessage() {
    const message = fullChatInput.value.trim();
    if (!message) return;
    
    // 添加用户消息
    addMessageToContainer(message, 'user', fullChatMessages);
    
    // 清空输入框
    fullChatInput.value = '';
    fullChatInput.style.height = 'auto';
    fullChatSend.disabled = true;
    
    // 滚动到底部
    scrollToBottom(fullChatMessages);
    
    // 模拟AI回复
    setTimeout(() => {
        simulateAIResponseForFullChat(message);
    }, 1000 + Math.random() * 2000);
}

// 添加消息到聊天容器
function addMessage(content, type, container = chatMessages) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    
    const p = document.createElement('p');
    p.textContent = content;
    bubbleDiv.appendChild(p);
    
    messageDiv.appendChild(bubbleDiv);
    container.appendChild(messageDiv);
    
    // 滚动到底部
    scrollToBottom(container);
}

// 添加消息到指定容器
function addMessageToContainer(content, type, container) {
    addMessage(content, type, container);
}

// 滚动到底部
function scrollToBottom(container = chatMessages) {
    setTimeout(() => {
        container.scrollTop = container.scrollHeight;
    }, 100);
}

// 模拟AI回复
function simulateAIResponse(userMessage) {
    // 隐藏加载状态
    sendButton.classList.remove('loading');
    sendButton.innerHTML = '<i class="fas fa-paper-plane"></i>';
    
    // 显示打字指示器
    showTypingIndicator();
    
    // 模拟打字延迟
    setTimeout(() => {
        hideTypingIndicator();
        
        // 生成AI回复
        const aiResponse = generateAIResponse(userMessage);
        addMessage(aiResponse, 'ai');
        
        // 如果聊天窗口关闭，显示未读消息提示
        if (!isChatOpen) {
            showUnreadNotification();
        }
    }, 2000 + Math.random() * 3000);
}

// 模拟完整版AI回复
function simulateAIResponseForFullChat(userMessage) {
    // 显示打字指示器
    showTypingIndicator(fullChatMessages);
    
    // 模拟打字延迟
    setTimeout(() => {
        hideTypingIndicator();
        
        // 生成AI回复
        const aiResponse = generateAIResponse(userMessage);
        addMessageToContainer(aiResponse, 'ai', fullChatMessages);
    }, 2000 + Math.random() * 3000);
}

// 生成AI回复
function generateAIResponse(userMessage) {
    const responses = [
        "这是一个很有趣的问题！让我想想...",
        "我理解你的想法，这确实值得深入探讨。",
        "根据我的分析，我认为这个问题可以从多个角度来看。",
        "谢谢你的分享！这让我学到了新的东西。",
        "我同意你的观点，这确实是一个重要的考虑因素。",
        "让我为你详细解释一下这个概念...",
        "这是一个很好的观察！你有没有考虑过其他可能性？",
        "我明白你的困惑，让我用更简单的方式来解释。",
        "这让我想起了另一个相关的概念...",
        "你的想法很有创意！我建议我们可以进一步探讨。"
    ];
    
    // 根据用户消息内容生成更相关的回复
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('你好') || lowerMessage.includes('hi') || lowerMessage.includes('hello')) {
        return "你好！很高兴见到你！有什么我可以帮助你的吗？";
    } else if (lowerMessage.includes('谢谢') || lowerMessage.includes('thank')) {
        return "不客气！我很高兴能帮助你。还有其他问题吗？";
    } else if (lowerMessage.includes('再见') || lowerMessage.includes('bye')) {
        return "再见！期待下次与你交流！";
    } else if (lowerMessage.includes('帮助') || lowerMessage.includes('help')) {
        return "我很乐意帮助你！请告诉我你需要什么帮助，我会尽力为你解答。";
    } else if (lowerMessage.includes('天气')) {
        return "抱歉，我无法获取实时天气信息。建议你查看天气应用或网站获取准确的天气预报。";
    } else if (lowerMessage.includes('时间')) {
        return `现在的时间是 ${new Date().toLocaleString('zh-CN')}。`;
    } else {
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// 显示打字指示器
function showTypingIndicator(container = chatMessages) {
    const indicator = document.getElementById('typingIndicator');
    if (container === fullChatMessages) {
        // 为完整版聊天创建打字指示器
        const fullTypingIndicator = document.createElement('div');
        fullTypingIndicator.className = 'typing-indicator show';
        fullTypingIndicator.innerHTML = `
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        container.appendChild(fullTypingIndicator);
        scrollToBottom(container);
    } else {
        indicator.classList.add('show');
        chatMessages.appendChild(indicator);
        scrollToBottom();
    }
}

// 隐藏打字指示器
function hideTypingIndicator(container = chatMessages) {
    if (container === fullChatMessages) {
        const indicators = container.querySelectorAll('.typing-indicator');
        indicators.forEach(indicator => indicator.remove());
    } else {
        const indicator = document.getElementById('typingIndicator');
        indicator.classList.remove('show');
        indicator.remove();
    }
}

// 显示未读消息通知
function showUnreadNotification() {
    hasUnreadMessages = true;
    notificationDot.style.display = 'block';
    floatingButton.classList.add('pulse');
}

// 显示错误消息
function showError() {
    errorMessage.classList.add('show');
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 3000);
}

// 初始化拖拽功能
function initializeDrag() {
    chatHeader.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
    
    // 触摸事件支持
    chatHeader.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('touchend', endDrag);
}

// 开始拖拽
function startDrag(e) {
    if (isMinimized) return;
    
    isDragging = true;
    chatWindow.style.transition = 'none';
    
    const rect = chatWindow.getBoundingClientRect();
    const clientX = e.type === 'mousedown' ? e.clientX : e.touches[0].clientX;
    const clientY = e.type === 'mousedown' ? e.clientY : e.touches[0].clientY;
    
    dragOffset.x = clientX - rect.left;
    dragOffset.y = clientY - rect.top;
    
    e.preventDefault();
}

// 拖拽中
function drag(e) {
    if (!isDragging) return;
    
    const clientX = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
    const clientY = e.type === 'mousemove' ? e.clientY : e.touches[0].clientY;
    
    const x = clientX - dragOffset.x;
    const y = clientY - dragOffset.y;
    
    // 限制拖拽范围
    const maxX = window.innerWidth - chatWindow.offsetWidth;
    const maxY = window.innerHeight - chatWindow.offsetHeight;
    
    const constrainedX = Math.max(0, Math.min(x, maxX));
    const constrainedY = Math.max(0, Math.min(y, maxY));
    
    chatWindow.style.left = constrainedX + 'px';
    chatWindow.style.top = constrainedY + 'px';
    chatWindow.style.right = 'auto';
    chatWindow.style.bottom = 'auto';
    
    e.preventDefault();
}

// 结束拖拽
function endDrag() {
    if (!isDragging) return;
    
    isDragging = false;
    chatWindow.style.transition = '';
}

// 页面可见性变化处理
document.addEventListener('visibilitychange', function() {
    if (document.hidden && isChatOpen) {
        // 页面隐藏时，如果有新消息，显示通知
        setTimeout(() => {
            if (!document.hidden && hasUnreadMessages) {
                showUnreadNotification();
            }
        }, 1000);
    }
});

// 窗口大小变化处理
window.addEventListener('resize', function() {
    if (isChatOpen && window.innerWidth <= 768) {
        // 移动端时重置位置
        chatWindow.style.left = 'auto';
        chatWindow.style.top = 'auto';
        chatWindow.style.right = 'auto';
        chatWindow.style.bottom = 'auto';
    }
});

// 添加一些示例交互
document.addEventListener('DOMContentLoaded', function() {
    // 添加欢迎消息
    setTimeout(() => {
        if (!isChatOpen) {
            showUnreadNotification();
        }
    }, 3000);
});

// 导出函数供外部使用（如果需要）
window.ChatApp = {
    openChat,
    closeChat,
    sendMessage,
    showError
};
