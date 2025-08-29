/* Script da calculadora */

// Seleciona os elementos HTML
const display = document.querySelector("#display"); // Seleciona os elementos onde os números e os resultados aparecerem
const buttons = document.querySelectorAll("button"); // Seleciona todos os botões da calculadora

// Configurando os botões numéricos e de operação
// forEach => Executa uma função callback para cada elemento de um array (matriz)
// callback é uma chamada de retorno, isto é, ele retorna o processamento de um comando
// OBS => "innerText" é usado para alterar o conteúdo do display
buttons.forEach((item) => { 
    item.onclick = () => {
        // onclick => Evento de click para todas as interações
        if(item.id == "clear"){ // Quando "clear" é acionado...
            display.innerText = ""; // O display é limpado
        } else if (item.id == "backspace"){ // Quando backspace é acionado...
            let string = display.innerText.toString(); // Pega o texto atual é o converte para String
            display.innerText = string.substr(0, string.length - 1); // Pega o último elemento da string (string.length - 1) e o remove
        } else if (display.innerText != "" && item.id == "equal"){ // Quando "equal" é acionado
            display.innerText = eval(display.innerText); // Através do "eval()", o programa mostra a expressão matemática
            // eval() => Método que avalia e executa uma string como código JS
        } else if(display.innerText == "" && item.id == "equal"){ // Se Quando se aciona "equal" com o display vazio
            setTimeout(() => (display.innerText = ""), 2000) // Não faz nada, porém, após 2 segundos garante que o display permaneça vazio
        } else { // Para qualquer outro botão...
            display.innerText += item.id; // Adiciona o id do botão ao conteúdo atual do display (Ex: 1, 2, 3, 4, ...)
        }
    };
});

// Sistema de Tema Escuro/Claro
// Documentação do DOM
const themeToggleBtn = document.querySelector(".theme-toggler"); // Variável que manipula o botão de troca de tema
const calculator = document.querySelector(".calculator"); // Variável que manipula a Div de calculator
const toggleIcon = document.querySelector(".toggler-icon"); // Variável que manipula o ícone de theme-toggler
let isDark = true; // Inicialmente tema escuro está ativo

themeToggleBtn.onclick = () => { // Quando o botão de troca de tema é acionado 
    calculator.classList.toggle("dark"); // Alterna a class para "dark"
    themeToggleBtn.classList.toggle("dark"); // Alterna a classe do próprio botão
    isDark = !isDark; // Atualiza a variável "isDark", isto é, o inverte usando o operador not (!)
};

