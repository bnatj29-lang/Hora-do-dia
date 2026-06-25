function carregar() {

var msg = document.getElementById('msg')
var saudacao = ""
var img = document.getElementById('imagem')
var data = new Date()
var hora = data.getHours().toString().padStart(2,'0')
var minuto = data.getMinutes().toString().padStart(2,'0')
var segundo = data.getSeconds().toString().padStart(2,'0')

if (hora >= 0 && hora < 12){
    saudacao = "Bom dia!"
    img.src = 'manha.png'
    document.body.style.background = '#fab96f'

} else if (hora >= 12 && hora <= 18){
    saudacao = "Boa tarde!"
    img.src = 'tarde.png'
    document.body.style.background = '#fbb339'
} else {
    saudacao = "Boa noite!"
    img.src = 'noite.png'
    document.body.style.background = '#4f6a86'
    }

    msg.innerHTML = `
<h2>${saudacao}</h2>
Agora sao ${hora}:${minuto}:${segundo}
`
}

carregar()
setInterval(carregar, 1000)