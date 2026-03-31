function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fAno = document.querySelector('input#txtano')
    var res = document.querySelector('div#res')
    
    if (fAno.value.length == 0 || Number(fAno.value) > ano) {
        window.alert(' [ERRO] dados inexistentes !!')
    } else {
        var fsex = document.querySelectorAll('input[name="radsex"]')
        var idade = ano - Number(fAno.value)
        var gen = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if (fsex[0].checked) {
            gen = 'homem'
            if (idade >= 18 && idade < 60) {
                img.setAttribute('src', 'homemnovo.png')

            } else if (idade > 60) {
                img.setAttribute('src', 'oldman.png')

            }
        } else if (fsex[1].checked) {
            gen = 'mulher'
            if (idade > 18 && idade < 60) {
                img.setAttribute('src', 'youngwoman.png')

            } else {
                img.setAttribute('src', 'oldwoman.png')
            }
        }
        res.innerHTML = ` Detectamos um ${gen} com ${idade} anos de idade ! `
        res.appendChild(img)
        res.style.textAlign = 'center'
        



    }
}