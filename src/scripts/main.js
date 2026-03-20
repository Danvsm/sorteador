document.addEventListener("DOMContentLoaded", function(){
    document.getElementById('form-sorteador').addEventListener('submit',  function(event){
        event.preventDefault()
        let numeroMaximo = document.getElementById('numero-maximo').value
        numeroMaximo = parseInt(numeroMaximo)

        let numeroAleatorio = Math.random() * numeroMaximo
        numeroAleatorio = Math.floor(numeroAleatorio + 1) 
        let resultado = document.querySelector('.resultado')

        resultado.style.display = 'block'

        document.getElementById('resultado-valor').innerText = numeroAleatorio
        document.getElementById('numero-maximo').value = ''
        

    })
})