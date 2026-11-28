/* Botão "WhatsApp" da seção de ajuda.
   O endereço é fixo, e não location.href, para que o link compartilhado aponte
   sempre para o domínio oficial, mesmo quando a página é aberta por outro endereço. */
(function () {
  var botao = document.getElementById('whatsapp');
  var endereco = 'https://www.adotarchico.com.br/';
  var mensagem = 'Conheça o Chico, um gato preto super dócil que está para adoção em São José do Rio Preto - SP';
  var conteudo = encodeURIComponent(mensagem + '\n\n' + endereco);

  botao.href = 'https://api.whatsapp.com/send?text=' + conteudo;
})();
