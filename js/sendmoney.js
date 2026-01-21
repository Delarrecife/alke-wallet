$(function () {

  $('main').hide().fadeIn(400);

  let saldo = Number(localStorage.getItem('saldo')) || 0;
  let movimientos = JSON.parse(localStorage.getItem('movimientos')) || [];
  let contactos = JSON.parse(localStorage.getItem('contactos')) || [];

  let contactoSeleccionado = null;

  const lista = $('#listaContactos');
  const mensaje = $('#mensaje');

  function renderContactos(filtro = '') {
    lista.empty();

    const filtrados = contactos.filter(c =>
      c.nombre.toLowerCase().includes(filtro) ||
      c.alias.toLowerCase().includes(filtro)
    );

    if (filtrados.length === 0) {
      lista.append(`<li class="list-group-item text-center">Sin contactos</li>`);
      return;
    }

    filtrados.forEach((c, i) => {
      lista.append(`
        <li class="list-group-item contacto" data-index="${i}">
          <strong>${c.nombre}</strong><br>
          <small>${c.banco} · ${c.alias}</small>
        </li>
      `);
    });
  }

  renderContactos();

  $('#buscar').on('keyup', function () {
    renderContactos($(this).val().toLowerCase());
  });

  $('#btnNuevo').click(() => $('#contactForm').toggleClass('d-none'));

  $('#contactForm').submit(function (e) {
    e.preventDefault();

    const nuevo = {
      nombre: $('#nombre').val(),
      cbu: $('#cbu').val(),
      alias: $('#alias').val(),
      banco: $('#banco').val()
    };

    contactos.push(nuevo);
    localStorage.setItem('contactos', JSON.stringify(contactos));

    this.reset();
    $(this).addClass('d-none');

    mensaje.html(`<div class="alert alert-success">Contacto agregado</div>`);
    renderContactos();
  });

  $(document).on('click', '.contacto', function () {
    $('.contacto').removeClass('active');
    $(this).addClass('active');

    contactoSeleccionado = $(this).data('index');
    $('#btnEnviar').removeClass('d-none');
  });

  $('#btnEnviar').click(function () {
    const monto = Number($('#monto').val());

    if (!monto || monto <= 0) {
      mensaje.html(`<div class="alert alert-danger">Monto inválido</div>`);
      return;
    }

    if (monto > saldo) {
      movimientos.push({
        tipo: 'Envío',
        monto,
        fecha: new Date().toLocaleString(),
        estado: 'rechazado'
      });

      localStorage.setItem('movimientos', JSON.stringify(movimientos));

      mensaje.html(
        `<div class="alert alert-danger">Saldo insuficiente</div>`
      );
      return;
    }

    saldo -= monto;
    localStorage.setItem('saldo', saldo);

    movimientos.push({
      tipo: 'Envío',
      monto,
      fecha: new Date().toLocaleString(),
      estado: 'ok'
    });

    localStorage.setItem('movimientos', JSON.stringify(movimientos));

    mensaje.html(
      `<div class="alert alert-success">Transferencia realizada</div>`
    );

    setTimeout(() => window.location.href = 'menu.html', 1500);
  });

});
