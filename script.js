document.addEventListener("DOMContentLoaded", () => {

    /* ---------------------------------- */
    /* 1. NAVEGAÇÃO MOBILE (HAMBÚRGUER)   */
    /* ---------------------------------- */
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('nav');

    if (navToggle && nav) {
        navToggle.addEventListener('click', () => {
            // Adiciona/Remove a classe 'nav--open' no elemento <nav>
            nav.classList.toggle('nav--open');
        });
    }

    /* ---------------------------------- */
    /* 2. FUNCIONALIDADE DO MODAL         */
    /* ---------------------------------- */

    // Seleciona todos os botões que abrem modais
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    // Seleciona todos os botões que fecham modais
    const closeModalButtons = document.querySelectorAll('[data-modal-close]');

    // Adiciona listener para todos os botões de ABRIR
    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            if (modal) {
                openModal(modal);
            }
        });
    });

    // Adiciona listener para todos os botões de FECHAR
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Encontra o modal pai do botão de fechar
            const modal = button.closest('.modal');
            if (modal) {
                closeModal(modal);
            }
        });
    });

    // Função para abrir um modal
    function openModal(modal) {
        if (modal == null) return;
        modal.classList.add('modal--open');
    }

    // Função para fechar um modal
    function closeModal(modal) {
        if (modal == null) return;
        modal.classList.remove('modal--open');
    }

    // Opcional: Fechar modal ao clicar fora (no backdrop)
    document.querySelectorAll('.modal__backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', () => {
            const modal = backdrop.closest('.modal');
            if(modal) {
                closeModal(modal);
            }
        });
    });


    /* ---------------------------------- */
    /* 3. MÁSCARAS DO FORMULÁRIO          */
    /* ---------------------------------- */
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');
    const cepInput = document.getElementById('cep');

    // Máscara de CPF (000.000.000-00)
    if(cpfInput) {
        cpfInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value.slice(0, 14); // Limita ao tamanho máximo
        });
    }

    // Máscara de Telefone (00) 90000-0000
    if(telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/^(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = value.slice(0, 15); // Limita ao tamanho máximo
        });
    }

    // Máscara de CEP (00000-000) e busca de API
    if(cepInput) {
        cepInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/^(\d{5})(\d)/, '$1-$2');
            e.target.value = value.slice(0, 9); // Limita ao tamanho máximo
        });

        // Busca de CEP (ViaCEP) ao perder o foco
        cepInput.addEventListener('blur', (e) => {
            const cep = e.target.value.replace(/\D/g, '');
            if (cep.length === 8) {
                fetch(`https://viacep.com.br/ws/${cep}/json/`)
                    .then(res => res.json())
                    .then(data => {
                        if (!data.erro) {
                            document.getElementById('endereco').value = `${data.logradouro}, ${data.bairro}`;
                            document.getElementById('cidade').value = data.localidade;
                            document.getElementById('estado').value = data.uf;
                        }
                    })
                    .catch(err => console.error("Falha ao buscar CEP.", err));
            }
        });
    }
});
