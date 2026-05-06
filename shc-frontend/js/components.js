// js/components.js

document.addEventListener('DOMContentLoaded', () => {
    injectHeader();
    injectPasswordModal();
});

// 1. COMPONENTE: HEADER GLOBAL
function injectHeader() {
    const header = document.getElementById('app-header');
    if (!header) return;

    // Lê os parâmetros passados no HTML
    const backUrl = header.getAttribute('data-back-url');
    const backHistory = header.hasAttribute('data-back-history');
    const hideLogout = header.hasAttribute('data-hide-logout');

    let leftContent = '<div></div>'; // Espaçador para flexbox
    if (backUrl) {
        leftContent = `<a href="${backUrl}" class="logout-btn"><i class="fas fa-chevron-circle-left"></i> Voltar</a>`;
    } else if (backHistory) {
        leftContent = `<a href="javascript:history.back()" class="logout-btn"><i class="fas fa-arrow-left"></i> Voltar</a>`;
    }

    let rightContent = '<div></div>'; // Espaçador para flexbox
    if (!hideLogout) {
        rightContent = `<a href="#" id="global-logout-btn" class="logout-btn"><i class="fas fa-sign-out-alt"></i> Sair</a>`;
    }

    // Injeta o HTML
    header.className = 'header';
    header.innerHTML = `
        ${leftContent}
        <div class="logo">
            <img src="logo.png" alt="Logo SHC" class="header-logo">
        </div>
        ${rightContent}
    `;

    // LÓGICA GLOBAL DE LOGOUT (Centralizada aqui!)
    const logoutBtn = document.getElementById('global-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                const token = localStorage.getItem('authToken');
                // Assume que API_BASE_URL já foi declarada no utils.js
                if (token) {
                    await fetch(`${API_BASE_URL}/api/auth/logout`, {
                        method: 'POST',
                        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
                    });
                }
            } catch (err) { 
                console.warn('Logout offline ou falha na API', err); 
            } finally {
                localStorage.removeItem('authToken');
                localStorage.removeItem('userData');
                window.location.href = 'index.html';
            }
        });
    }
}

// 2. COMPONENTE: MODAL DE ALTERAÇÃO DE SENHA
function injectPasswordModal() {
    const placeholder = document.getElementById('password-modal-placeholder');
    if (!placeholder) return;

    placeholder.outerHTML = `
    <dialog id="password-modal" class="password-modal">
        <div class="modal-header">
            <h2 class="modal-title">Alterar Senha</h2>
            <button id="close-modal-btn" class="close-btn" title="Fechar">&times;</button>
        </div>
        <form id="password-form" novalidate>
            <div class="form-group"><label for="current-password">Senha Atual</label><input type="password" id="current-password"></div>
            <div class="form-group"><label for="new-password">Nova Senha</label><input type="password" id="new-password" required></div>
            <div class="form-group"><label for="confirm-password">Confirmar Nova Senha</label><input type="password" id="confirm-password" required></div>
            <div class="modal-footer">
                <button type="button" id="cancel-btn" class="btn btn-secondary">Cancelar</button>
                <button type="submit" class="btn btn-primary">Salvar Alterações</button>
            </div>
        </form>
    </dialog>
    `;
}