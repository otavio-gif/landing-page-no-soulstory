// Medicao da pagina: carrega o Google Tag Manager (GA4, Clarity e Meta Pixel).
//
// Nao existe aviso de cookies, por decisao do Otavio em 23/12/2026: a medicao
// vale para todos. Nao trazer o aviso de volta.
//
// O GTM entra no primeiro toque, clique, rolagem ou tecla, ou 3 segundos depois
// do load, o que vier primeiro. E a mesma carga adiada do soulstory.com.br, e
// existe para a medicao nao pesar na primeira pintura.
//
// O formulario do Raio-X nao depende disto: ele fala direto com o Apps Script.
(function () {
  'use strict';

  var GTM_ID = 'GTM-M6ZR2J68';
  var HOST = 'no.soulstory.com.br';
  var ESPERA = 3000;
  var SINAIS = ['pointerdown', 'touchstart', 'scroll', 'keydown'];
  // Onde o aviso antigo guardava a resposta da pessoa.
  var CHAVE_ANTIGA = 'soulstory:consentimento-cookies';

  // Quem clicou em Recusar no aviso antigo continua fora da medicao: a escolha
  // foi feita com a promessa de ser respeitada.
  function recusouNoAvisoAntigo() {
    try {
      return (JSON.parse(window.localStorage.getItem(CHAVE_ANTIGA)) || {}).escolha === 'recusado';
    } catch (e) {
      return false;
    }
  }

  // Previa e computador de teste nao sao medidos.
  if (window.location.hostname !== HOST || recusouNoAvisoAntigo()) return;

  var carregado = false;
  function carregar() {
    if (carregado) return;
    carregado = true;
    SINAIS.forEach(function (s) { window.removeEventListener(s, carregar); });
    // Os eventos do formulario podem ja estar na fila: o GTM le todos ao chegar.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(script);
  }

  SINAIS.forEach(function (s) { window.addEventListener(s, carregar, { passive: true }); });
  function contar() { setTimeout(carregar, ESPERA); }
  if (document.readyState === 'complete') contar();
  else window.addEventListener('load', contar);
})();
