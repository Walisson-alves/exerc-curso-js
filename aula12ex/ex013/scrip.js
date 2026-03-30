function carregar(){
var msg= document.getElementById('msg')
var img = document.getElementById('imagem')
var data = new Date()
var hora = 6// data.getHours()
msg.innerHTML = ` Agora são ${hora} horas `
if(hora>= 0 && hora<12){
    img.src='fotoDia.png' 
    document.body.style.background='#e4e4ee'
}else if(hora>=12 && hora <18){
    img.src='fotoTarde.png'
    document.body.style.background='#b6ac22'
}else{
    img.src='fotoNoite.png'
    document.body.style.background='#515154'
}
}
