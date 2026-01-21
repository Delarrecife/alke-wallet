$(function () {

  // Animación de entrada
  $('main').hide().fadeIn(400);

  // Obtener saldo y movimientos
  let saldo = Number(localStorage.getItem('saldo')) || 0;
  let movimientos = JSON.parse(localStorage.getItem('movimientos')) || [];

  // Mostrar saldo actual
  $('#saldoActual').text(saldo);

  // Evento depósito
  $('#depositForm').on('submit', function (e) {
    e.preventDefault();

    const monto = Number($('#monto').val());

    // Validación básica
    if (isNaN(monto) || monto <= 0) {
      $('#alert-container').html(
        `<div class="alert alert-danger">Ingresa un monto válido</div>`
      );
      return;
    }

    // Actualizar saldo
    saldo += monto;
    localStorage.setItem('saldo', saldo);

    // Registrar movimiento con fecha y hora
    movimientos.push({
      tipo: 'Depósito',
      monto: monto,
      fecha: new Date().toLocaleString(),
      estado: 'ok'
    });

    localStorage.setItem('movimientos', JSON.stringify(movimientos));

    // Mensaje éxito
    $('#alert-container').html(
      `<div class="alert alert-success">
        Depósito realizado con éxito
      </div>`
    );

    // Redirigir al menú
    setTimeout(() => {
      window.location.href = 'menu.html';
    }, 1500);
  });

  // Volver al menú
  $('#btnVolver').on('click', function () {
    window.location.href = 'menu.html';
  });

});
