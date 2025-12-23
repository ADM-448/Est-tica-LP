document
  .getElementById("form-contato")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Impede a página de recarregar

    // Coletando os dados
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const whatsapp = document.getElementById("whatsapp").value;
    const mensagem = document.getElementById("mensagem").value;
    const status = document.getElementById("status-envio");

    // Simulação de envio
    status.innerHTML = "Enviando...";
    status.className = "";

    setTimeout(() => {
      // Aqui você poderia usar o fetch() para enviar a um servidor real
      console.log("Dados coletados:", { nome, email, whatsapp, mensagem });

      status.innerHTML = "Obrigado, " + nome + "! Recebemos sua mensagem.";
      status.className = "sucesso";

      // Limpar o formulário
      document.getElementById("form-contato").reset();
    }, 1500);
  });
