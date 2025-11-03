import Swal from "sweetalert2";
(function () {
    let eventos = [];

    const resumen = document.querySelector('#registro-resumen');
    if (resumen) {
        const eventosBoton = document.querySelectorAll('.evento__agregar');
        eventosBoton.forEach(boton => boton.addEventListener('click', seleccionarEvento));

        const formularioRegistro = document.querySelector('#registro');
        formularioRegistro.addEventListener('submit', submitFormulario);

        mostarEventos();

        function seleccionarEvento(e) {
            if (eventos.length < 5) {
                //Desahabilitar el evento
                e.target.disabled = true;
                eventos = [...eventos, {
                    id: e.target.dataset.id,
                    titulo: e.target.parentElement.querySelector('.evento__nombre').textContent.trim()
                }]
                mostarEventos();
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Maximo 5 Eventos",
                    confirmButtonText: 'OK'
                });
            }
        }

        function mostarEventos() {
            limpiarEventos();
            if (eventos.length > 0) {
                eventos.forEach(evento => {
                    const eventoDOM = document.createElement('DIV');
                    eventoDOM.classList.add('registro__evento');

                    const titulo = document.createElement('H3');
                    titulo.classList.add('registro__nombre');
                    titulo.textContent = evento.titulo;

                    const botonEliminar = document.createElement('BUTTON');
                    botonEliminar.classList.add('registro__eliminar');
                    botonEliminar.innerHTML = `<i class="fa-solid fa-trash"></i>`;
                    botonEliminar.onclick = function () {
                        eliminarEvento(evento.id);
                    }

                    //renderizar en el html
                    eventoDOM.appendChild(titulo);
                    eventoDOM.appendChild(botonEliminar);
                    resumen.appendChild(eventoDOM);
                })
            } else {
                const noRegistro = document.createElement('P');
                noRegistro.textContent = 'No hay eventos, añade hasta 5 del lado izquierdo';
                noRegistro.classList.add('regsitro__texto');
                resumen.appendChild(noRegistro);
            }
        }

        function eliminarEvento(id) {
            eventos = eventos.filter(evento => evento.id !== id);
            const botonAgregar = document.querySelector(`[data-id="${id}"]`);
            botonAgregar.disabled = false;
            mostarEventos();
        }

        function limpiarEventos() {
            while (resumen.firstChild) {
                resumen.removeChild(resumen.firstChild);
            }
        }

        async function submitFormulario(e) {
            e.preventDefault();

            const regalosId = document.querySelector('#regalo').value;
            const eventosId = eventos.map(evento => evento.id);
            if (eventosId.length === 0 || regalosId === '') {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Debes seleccionar al menos un evento y tu regalo",
                    confirmButtonText: 'OK'
                });
                return;
            }
            //Objeto de formadata
            console.log(regalosId);
            const datos = new FormData();
            datos.append('eventos', eventosId);
            datos.append('regalo_id', regalosId);


            const url = '/finalizar-registro/conferencias';
            const respuesta = await fetch(url, {
                method: 'POST',
                body: datos
            })
            const resultado = await respuesta.json();

            if (resultado.resultado) {
                Swal.fire(
                    'Registro Exitoso',
                    'Tus conferencias se han alamecenado y tu registro fue exitoso, te esperamos en DevWebCamp',
                    'success'
                ).then(() => location.href = `/boleto?id=${resultado.token}`);
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Hubo un error",
                    confirmButtonText: 'OK'
                }).then(() => location.reload());
            }
        }
    }
})();