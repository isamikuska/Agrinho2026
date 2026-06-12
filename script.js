// Espera o DOM carregar completamente
document.addEventListener('DOMContentLoaded', () => {
    
    const btnImpacto = document.getElementById('btn-impacto');
    const textoImpacto = document.getElementById('texto-impacto');

    // Validação para garantir que os elementos existem na tela
    if (btnImpacto && textoImpacto) {
        btnImpacto.addEventListener('click', () => {
            // Alterna a classe hidden para mostrar ou ocultar o texto complementar
            const isHidden = textoImpacto.classList.toggle('hidden');
            
            // Atualiza o texto do botão dinamicamente para melhorar a experiência do usuário (UX)
            if (isHidden) {
                btnImpacto.textContent = 'Ver Impacto Econômico';
            } else {
                btnImpacto.textContent = 'Ocultar Detalhes';
            }
        });
    }

});