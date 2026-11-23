/* Botão de compartilhar no WhatsApp.
   Monta o link com a mensagem abaixo e o endereço oficial do site. */
(function () {
  var botao = document.getElementById('whatsapp');
  var endereco = 'https://www.adotarchico.com.br/';
  var mensagem = 'Conheça o Chico, um gato preto super dócil que está para adoção em São José do Rio Preto - SP';
  var conteudo = encodeURIComponent(mensagem + '\n\n' + endereco);

  botao.href = 'https://api.whatsapp.com/send?text=' + conteudo;
})();
