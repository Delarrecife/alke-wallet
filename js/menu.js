$(function () {

  // Fade in general
  $('main').hide().fadeIn(400);

  // Obtener saldo desde localStorage
  let saldo = Number(localStorage.getItem('saldo'));

  // Si no existe saldo aún, inicializar
  if (isNaN(saldo)) {
    saldo = 0;
    localStorage.setItem('saldo', saldo);
  }

  // Mostrar saldo en pantalla
  $('#saldo').text(saldo);

  // Función de redirección con UX
  function redirigir(texto, url) {
    $('#mensaje')
      .hide()
      .html(`<div class="alert alert-dark">Redirigiendo a ${texto}...</div>`)
      .fadeIn(300);

    setTimeout(() => {
      $('main').fadeOut(300, () => {
        window.location.href = url;
      });
    }, 1000);
  }

  // Eventos botones
  $('#btnDepositar').on('click', function () {
    redirigir('Depósito', 'deposit.html');
  });

  $('#btnEnviar').on('click', function () {
    redirigir('Enviar dinero', 'sendmoney.html');
  });

  $('#btnMovimientos').on('click', function () {
    redirigir('Últimos movimientos', 'transactions.html');
  });

});
