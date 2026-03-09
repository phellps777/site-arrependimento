function carregarMensagens(){

let lista = document.getElementById("lista")

if(!lista) return

lista.innerHTML = ""

let mensagens = JSON.parse(localStorage.getItem("oracoes")) || []

mensagens.reverse().forEach(msg => {

let div = document.createElement("div")

div.className = "oracao"

div.innerText = msg

lista.appendChild(div)

})

}

function enviarMensagem(){

let campo = document.getElementById("mensagem")

let texto = campo.value.trim()

if(texto === ""){

alert("Escreva uma oração primeiro.")

return

}

let mensagens = JSON.parse(localStorage.getItem("oracoes")) || []

mensagens.push(texto)

localStorage.setItem("oracoes", JSON.stringify(mensagens))

campo.value = ""

carregarMensagens()

}

setInterval(carregarMensagens, 1000)

carregarMensagens()