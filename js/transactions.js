$(function () {

  // Animación de entrada
  $('main').hide().fadeIn(400);

  const lista = $('#listaMovimientos');
  const mensaje = $('#mensaje');

  let movimientos = JSON.parse(localStorage.getItem('movimientos')) || [];

  if (movimientos.length === 0) {
    lista.html(
      `<li class="list-group-item text-center">
        No hay movimientos registrados
      </li>`
    );
    return;
  }

  movimientos.forEach(mov => {

    // Compatibilidad con movimientos antiguos (string)
    if (typeof mov === 'string') {
      lista.append(
        `<li class="list-group-item">${mov}</li>`
      );
      return;
    }

    // Nuevo formato (objeto)
    const tipo = mov.tipo || 'Movimiento';
    const monto = mov.monto || 0;
    const fecha = mov.fecha || '';
    const estado = mov.estado || 'ok';

    if (estado === 'rechazado') {
      lista.append(`
        <li class="list-group-item">
          <strong>${tipo}</strong> - $${monto}<br>
          <small class="text-muted">${fecha}</small>
          <div class="text-danger mt-1">❌ Saldo insuficiente</div>
        </li>
      `);
    } else {
      lista.append(`
        <li class="list-group-item">
          <strong>${tipo}</strong> - $${monto}<br>
          <small class="text-muted">${fecha}</small>
        </li>
      `);
    }
  });

  $('#btnVolver').on('click', function () {
    window.location.href = 'menu.html';
  });

});
