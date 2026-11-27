// Ajuste apenas o endereço da API caso a porta exibida no terminal seja diferente.
const API_URL = "http://localhost:5224/api/Atividades";

// O desenvolvimento das funcionalidades será realizado durante a prova.

const buscar = document.querySelector("#buscar");
const tituloPagina = document.querySelector('#tituloPage')
const anoAtv = document.querySelector('#anoAtv');
const saida = document.querySelector('#saida');

buscar.addEventListener("click", function () {
    fetch(API_URL)

        .then(function (resp) {
            if (!resp.ok) {
                throw new Error("API está retornando com erro!");
            }

            return resp.json();
        })

        .then(function (dados) {
            saida.textContent = JSON.stringify(dados, null, 2);
            
            tituloPagina.textContent = dados[0].titulo;
            anoAtv.textContent = dados[0].ano;

            status.textContent = "GET feito com sucesso!";
            status.className = "alert alert-success mt-3"


        })

        .catch(function (erro) {
            saida.textContent = erro.message;
            status.textContent = "Não foi possivel consultar a API!";
            status.className = "alert alert-danger mt-3";
        })
});