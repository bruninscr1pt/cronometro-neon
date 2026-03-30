let horas = 0;
let minutos = 0;
let segundos = 0;
let milissegundos = 0;

let intervalo;

let botaoIniciar = document.getElementById('iniciar');
let botaoPausar = document.getElementById('pausar');
let botaoZerar = document.getElementById('resetar');

botaoIniciar.onclick = function() {  

    if (intervalo) return;

    intervalo = setInterval(() => {

        milissegundos += 10;

        if (milissegundos >= 1000) {
            milissegundos = 0;
            segundos++;
        }

        if (segundos >= 60) {
            segundos = 0;
            minutos++;
        }

        if (minutos >= 60) {
            minutos = 0;
            horas++;
        }

        document.getElementById("horas").innerText = String(horas).padStart(2, '0');
        document.getElementById("minutos").innerText = String(minutos).padStart(2, '0');
        document.getElementById("segundos").innerText = String(segundos).padStart(2, '0');
        document.getElementById("milissegundos").innerText = String(milissegundos).padStart(3, '0');

    }, 10);
}

botaoPausar.onclick = function() {
    clearInterval(intervalo);
    intervalo = null;
}

botaoZerar.onclick = function() {
    clearInterval(intervalo);
    intervalo = null;

    horas = 0;
    minutos = 0;
    segundos = 0;
    milissegundos = 0;

    document.getElementById("horas").innerText = "00";
    document.getElementById("minutos").innerText = "00";
    document.getElementById("segundos").innerText = "00";
    document.getElementById("milissegundos").innerText = "000";
}