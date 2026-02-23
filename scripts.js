let inputTexto = document.querySelector(".input-texto")

let traducaoTexto = document.querySelector(".traducao")

let idioma = document.querySelector(".idioma")


async function traduzir() {

    //endereço da api de tradução
    let endereco = "https://api.mymemory.translated.net/get?q=" + inputTexto.value + "&langpair=pt-BR|" + idioma.value

    //resposta do servidor
    let resposta = await fetch(endereco)


    let dados = await resposta.json() //converter para json (forma melhor de trabalhar com dados)

    traducaoTexto.textContent = dados.responseData.translatedText //mostrar a tradução na tela



}

function ouvirVoz() {
    let voz = window.webkitSpeechRecognition

    let reconhecimentoVoz = new voz()

    reconhecimentoVoz.lang = "pt-BR" //definir o idioma para português do Brasil

    reconhecimentoVoz.onresult = (evento) => {
        let textoTranscricao = evento.results[0][0].transcript

        inputTexto.textContent = textoTranscricao

        traduzir() //chamar a função traduzir para traduzir o texto transcrito

    }

    reconhecimentoVoz.start() //iniciar o reconhecimento de voz
}