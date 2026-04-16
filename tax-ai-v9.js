class TaxAI {
    constructor() {
        const config = window.ALVES_CONFIG || {};
        const savedApiUrl = localStorage.getItem('ALVES_API_URL') || '';
        const savedPhone = localStorage.getItem('ALVES_LEAD_PHONE') || '';

        this.backendUrl = config.API_URL || savedApiUrl || '/api/chat';
        this.phone = config.WHATSAPP_PHONE || savedPhone || '5511998274209';
        this.init();
    }

    init() {
        this.injectStyles();
        this.injectHTML();
        this.setupListeners();
    }

    injectStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .chat-widget { position: fixed; bottom: 20px; right: 20px; z-index: 9999; font-family: 'Inter', sans-serif; }
            .chat-button { width: 60px; height: 60px; background: #c5a059; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 10px 25px rgba(0,0,0,0.3); transition: all 0.3s ease; border: none; outline: none; }
            .chat-button:hover { transform: scale(1.08); background: #d4b47a; }
            .chat-status { position: absolute; top: 0; right: 0; width: 15px; height: 15px; background: #ffb000; border-radius: 50%; border: 2px solid white; }
            .chat-window { position: absolute; bottom: 80px; right: 0; width: 350px; height: 500px; background: #0a0e14; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; display: none; flex-direction: column; overflow: hidden; box-shadow: 0 15px 50px rgba(0,0,0,0.5); backdrop-filter: blur(10px); }
            .chat-header { background: #c5a059; padding: 15px 20px; color: black; display: flex; align-items: center; justify-content: space-between; }
            .chat-header h4 { margin: 0; font-family: 'Outfit', sans-serif; font-weight: 700; font-size: 1rem; }
            .chat-close { background: transparent; border: none; font-size: 1.2rem; cursor: pointer; }
            .chat-messages { flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 15px; color: #e0e6ed; font-size: 0.9rem; }
            .msg { max-width: 82%; padding: 10px 15px; border-radius: 15px; line-height: 1.45; white-space: pre-wrap; }
            .msg-user { align-self: flex-end; background: #c5a059; color: black; border-bottom-right-radius: 2px; }
            .msg-ai { align-self: flex-start; background: rgba(255,255,255,0.05); border-bottom-left-radius: 2px; }
            .chat-input-area { padding: 15px; background: rgba(0,0,0,0.3); border-top: 1px solid rgba(255,255,255,0.1); display: flex; gap: 10px; }
            .chat-input { flex: 1; background: transparent; border: none; color: white; outline: none; font-size: 0.9rem; }
            .chat-send { background: transparent; border: none; color: #c5a059; cursor: pointer; font-weight: 700; }
            @media (max-width: 480px) { .chat-window { width: 92vw; right: 0; } }
        `;
        document.head.appendChild(style);
    }

    injectHTML() {
        const div = document.createElement('div');
        div.className = 'chat-widget';
        div.innerHTML = `
            <button id="alves-chat-toggle" class="chat-button" aria-label="Abrir chat">
                <span style="font-size: 1.4rem;">AI</span>
                <span id="alves-chat-dot" class="chat-status"></span>
            </button>
            <div id="alves-chat-window" class="chat-window">
                <div class="chat-header">
                    <h4>RentalAI</h4>
                    <button id="alves-chat-close" class="chat-close" aria-label="Fechar">x</button>
                </div>
                <div id="alves-chat-msgs" class="chat-messages">
                    <div class="msg msg-ai">Ola! Sou o especialista em Reforma Tributaria da Alves Advocacia. Como posso ajudar sua locadora hoje?</div>
                </div>
                <div class="chat-input-area">
                    <input id="alves-chat-input" class="chat-input" type="text" placeholder="Digite sua duvida..." />
                    <button id="alves-chat-btn" class="chat-send">Enviar</button>
                </div>
            </div>
        `;
        document.body.appendChild(div);
        this.updateStatus('pending');
    }

    setupListeners() {
        const toggle = document.getElementById('alves-chat-toggle');
        const close = document.getElementById('alves-chat-close');
        const win = document.getElementById('alves-chat-window');
        const btn = document.getElementById('alves-chat-btn');
        const input = document.getElementById('alves-chat-input');

        toggle.onclick = () => {
            win.style.display = win.style.display === 'flex' ? 'none' : 'flex';
            if (win.style.display === 'flex') {
                input.focus();
            }
        };

        close.onclick = () => {
            win.style.display = 'none';
        };
        btn.onclick = () => this.handleSend();
        input.onkeypress = (e) => {
            if (e.key === 'Enter') {
                this.handleSend();
            }
        };
    }

    addMessage(text, role) {
        const container = document.getElementById('alves-chat-msgs');
        const div = document.createElement('div');
        div.className = `msg msg-${role}`;
        div.textContent = text;
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
        return div;
    }

    async postToBackend(message, mode = 'chat') {
        const response = await fetch(this.backendUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, mode })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(data.error || 'Falha ao consultar o backend.');
        }

        return data.answer;
    }

    async handleSend() {
        const input = document.getElementById('alves-chat-input');
        const text = input.value.trim();
        if (!text) {
            return;
        }

        this.addMessage(text, 'user');
        input.value = '';
        input.focus();

        const thinkingMsg = this.addMessage('Analisando...', 'ai');

        try {
            const answer = await this.postToBackend(text, 'chat');
            thinkingMsg.textContent = answer;
            this.updateStatus('online');
        } catch (error) {
            thinkingMsg.textContent = `Nao consegui responder agora. ${error.message} Voce tambem pode falar conosco no WhatsApp: https://wa.me/${this.phone}`;
            this.updateStatus('offline');
        }
    }

    async analyzeContract(text) {
        const content = String(text || '').trim();
        if (!content) {
            return 'Nenhum texto foi enviado para analise.';
        }

        try {
            const answer = await this.postToBackend(content, 'contract');
            this.updateStatus('online');
            return answer;
        } catch (error) {
            this.updateStatus('offline');
            return `Erro ao processar auditoria: ${error.message}`;
        }
    }

    updateStatus(state) {
        const dot = document.getElementById('alves-chat-dot');
        if (!dot) {
            return;
        }

        if (state === 'online') {
            dot.style.background = '#00ffa3';
            return;
        }
        if (state === 'offline') {
            dot.style.background = '#ff4d4d';
            return;
        }
        dot.style.background = '#ffb000';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.taxAI = new TaxAI();
});
