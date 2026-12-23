let numerosSorteados = [];
let intervaloAnterior = null;

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('numero-maximo').addEventListener('change', function() {
        let novoIntervalo = parseInt(this.value);

        if (!isNaN(novoIntervalo) && novoIntervalo >= 2 && intervaloAnterior !== null && novoIntervalo !== intervaloAnterior) {
            numerosSorteados = [];
            document.getElementById('lista-historico').innerHTML = '';
            document.querySelector('.historico').style.display = 'none';
            document.querySelector('.resultado').style.display = 'none';
        }
    });

    document.getElementById('form-sorteador').addEventListener('submit', function(evento) {
        evento.preventDefault();

        let numeroMax = document.getElementById('numero-maximo').value;
        numeroMax = parseInt(numeroMax);

        if (isNaN(numeroMax) || numeroMax < 2) {
            alert('Por favor, insira um número válido maior ou igual a 2.');
            return;
        }
        if (intervaloAnterior !== numeroMax) {
            numerosSorteados = [];
            document.getElementById('lista-historico').innerHTML = '';
            intervaloAnterior = numeroMax;
        }
        if (numerosSorteados.length >= numeroMax) {
            alert('Todos os números desse intervalo já foram sorteados!');
            return;
        }

        let numeroAleatorio;

        do {
            numeroAleatorio = Math.random() * numeroMax;
            numeroAleatorio = Math.floor(numeroAleatorio + 1);
        } while (numerosSorteados.includes(numeroAleatorio));

        numerosSorteados.push(numeroAleatorio);

        document.getElementById('resultado-valor').innerText = numeroAleatorio;
        document.querySelector('.resultado').style.display = 'block';

        let itemHistorico = document.createElement('li');
        itemHistorico.innerText = numeroAleatorio;
        document.getElementById('lista-historico').appendChild(itemHistorico);

        document.querySelector('.historico').style.display = 'block';
    })
})