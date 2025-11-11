// Função chamada quando o usuário clica no botão "Enviar"
function enviar() {

    // Pega o valor que o usuário digitou no campo com id "nome"
    let nome = document.getElementById("nome").value;

    // Pega o parágrafo onde a mensagem será mostrada (id="msg")
    let msg = document.getElementById("msg");

    // Verifica se o campo não está vazio
    if (nome) {
        // Se o usuário digitou algo, mostra uma saudação
        msg.innerText = "Olá, " + nome + "!";
    } else {
        // Se o campo estiver vazio, mostra uma mensagem de aviso
        msg.innerText = "Por favor, digite seu nome.";
    }
}
