console.log('login.js cargado correctamente');

$(function () {

  $('main').hide().fadeIn(400);

  $('#loginForm').on('submit', function (e) {
    e.preventDefault();

    const email = $('#email').val().trim();
    const password = $('#password').val().trim();

    // Credenciales válidas
    if (email === 'admin@wallet.cl' && password === '1234') {

      // Guardar sesión
      localStorage.setItem('usuario', email);
      localStorage.setItem('saldo', 60000);
      localStorage.setItem('movimientos', JSON.stringify([]));
      localStorage.setItem('contactos', JSON.stringify([]));

      $('#alert-container').html(
        `<div class="alert alert-success">Ingreso exitoso. Redirigiendo...</div>`
      );

      // REDIRECCIÓN AL MENÚ
      setTimeout(function () {
        window.location.href = 'menu.html';
      }, 1000);

    } else {
      $('#alert-container').html(
        `<div class="alert alert-danger">Usuario o contraseña incorrectos</div>`
      );
    }
  });

});
