
// ==========================================
// TECHMOZ INFORMÁTICA
// SCRIPT PRINCIPAL
// ==========================================


// ==========================================
// 1. VALIDAÇÃO DO FORMULÁRIO DE CONTACTO
// ==========================================

const formulario = document.getElementById("formContacto");

if (formulario) {

    const areaMensagem = document.createElement("p");
    areaMensagem.id = "mensagemForm";
    formulario.appendChild(areaMensagem);

    // Seleccionar automaticamente o serviço escolhido
    const parametrosURL = new URLSearchParams(window.location.search);
    const servicoEscolhido = parametrosURL.get("servico");
    const campoServico = document.getElementById("servico");

    if (servicoEscolhido && campoServico) {
        campoServico.value = servicoEscolhido;
    }

    // EVENTO SUBMIT: validar o formulário
    formulario.addEventListener("submit", function(event) {

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const servico = campoServico.value;
        const data = document.getElementById("data").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        let erros = [];

        // Verificar campos obrigatórios
        if (!nome || !email || !telefone || !servico || !data || !mensagem) {
            erros.push("Preencha todos os campos obrigatórios.");
        }

        // Validar formato do e-mail
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email && !formatoEmail.test(email)) {
            erros.push("Introduza um endereço de e-mail válido.");
        }

        // Validar telefone com exactamente 9 dígitos
        const formatoTelefone = /^\d{9}$/;

        if (telefone && !formatoTelefone.test(telefone)) {
            erros.push("O telefone deve conter exactamente 9 dígitos.");
        }

        // Apresentar erros ou mensagem de sucesso
        if (erros.length > 0) {

            event.preventDefault();

            areaMensagem.textContent = erros.join(" ");
            areaMensagem.style.color = "red";

        } else {

            areaMensagem.textContent = "Formulário validado com sucesso!";
            areaMensagem.style.color = "green";

            alert("Obrigado! Os seus dados foram validados.");
        }

    });


    // EVENTO INPUT: limpar mensagem ao escrever
    formulario.addEventListener("input", function() {
        areaMensagem.textContent = "";
    });


    // EVENTO CHANGE: detectar alteração do serviço
    if (campoServico) {

        campoServico.addEventListener("change", function() {

            areaMensagem.textContent =
                "Serviço seleccionado: " +
                this.options[this.selectedIndex].text;

            areaMensagem.style.color = "#12345a";

        });

    }

}


// ==========================================
// 2. BOTÃO DE DETALHES DOS SERVIÇOS
// ==========================================

const botaoDetalhes = document.getElementById("btnDetalhes");
const detalhesServicos = document.getElementById("detalhesServicos");

if (botaoDetalhes && detalhesServicos) {

    botaoDetalhes.addEventListener("click", function() {

        if (detalhesServicos.style.display === "none") {

            detalhesServicos.style.display = "block";
            botaoDetalhes.textContent = "Mostrar menos";

        } else {

            detalhesServicos.style.display = "none";
            botaoDetalhes.textContent = "Ver mais informações";

        }

    });

}


// ==========================================
// 3. FILTRO DE SERVIÇOS
// ==========================================

const filtroServico = document.getElementById("filtroServico");

if (filtroServico) {

    filtroServico.addEventListener("change", function() {

        const categoriaSelecionada = this.value;
        const servicos = document.querySelectorAll(".servico");

        servicos.forEach(function(servico) {

            const categoria = servico.dataset.categoria;

            if (
                categoriaSelecionada === "todos" ||
                categoriaSelecionada === categoria
            ) {

                servico.style.display = "block";

            } else {

                servico.style.display = "none";

            }

        });

    });

}
