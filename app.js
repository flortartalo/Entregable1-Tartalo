let edadingresada = parseInt(prompt("¿Es mayor de 18 años? Ingrese su edad: "));
if (edadingresada < 18) {
    alert("Lo sentimos, debés ser mayor de 18 años para usar el simulador.");
} else {
    console.log("Bienvenidos a ReadyTrip - Agencia de Viajes");
    alert("Comencemos con simulador de viajes ReadyTrip!");

    const destinos = [
        { nombre: "Argentina", precio: 200},
        { nombre: "Brasil", precio: 500},
        { nombre: "México", precio: 700},
        { nombre: "Europa", precio: 1000},
    ];

    const alojamientos = [
        { tipo: "Hostel", extra: 50},
        { tipo: "Hotel", extra: 100},
        { tipo: "Departamento", extra: 200}
    ];

    let continuar = true;

    while (continuar) {
        let opcion = parseInt(prompt(
            "Elige una opción:\n" +
            "1. Ver destinos disponibles\n" +
            "2. Simulador de viaje\n" +
            "3. Salir"
        ));

        switch (opcion) {
            case 1:
                let mensajeDestinos = "Destinos disponibles:\n";
                for (let i = 0; i < destinos.length; i++) {
                    mensajeDestinos += `${i + 1}. ${destinos[i].nombre} - USD ${destinos[i].precio} por día\n`;
                }
                alert(mensajeDestinos);
                break;
            case 2:
                let mensajeSeleccion = "Seleccioná el destino:\n";
                for (let i = 0; i < destinos.length; i++) {
                    mensajeSeleccion += `${i + 1}. ${destinos[i].nombre}\n`;
                }
                let indiceDestino = parseInt(prompt(mensajeSeleccion)) - 1;
                if (indiceDestino < 0 || indiceDestino >= destinos.length) {
                    alert("Opción de destino no válida.");
                    break;
                }
                let mensajeAlojamiento = "Seleccioná el tipo de alojamiento:\n";
                for (let i = 0; i < alojamientos.length; i++) {
                    mensajeAlojamiento += `${i + 1}. ${alojamientos[i].tipo}\n`;
                }
                let indiceAlojamiento = parseInt(prompt(mensajeAlojamiento)) - 1;
                if (indiceAlojamiento < 0 || indiceAlojamiento >= alojamientos.length) {
                    alert("Opción de alojamiento no válida.");
                    break;
                }

                let dias = parseInt(prompt("¿Cuántos días querés viajar?: "));
                let personas = parseInt(prompt("¿Cuántas personas son?: "));

                let precioBase = destinos[indiceDestino].precio;
                let extra = alojamientos[indiceAlojamiento].extra;
                let total = (precioBase + extra) * dias * personas;

                let confirmacion = confirm(
                    `Resumen del viaje\n` +
                    `Destino: ${destinos[indiceDestino].nombre}\n` +
                    `Alojamiento: ${alojamientos[indiceAlojamiento].tipo}\n` +
                    `Días: ${dias}\n` +
                    `Personas: ${personas}\n\n` +
                    `Total: USD ${total.toFixed(2)}\n\n` +
                    `¿Deseás confirmar la reserva?`
                );

                if (confirmacion) {
                    alert("¡Reserva confirmada! Gracias por viajar con ReadyTrip!");
                } else {
                    alert("Reserva cancelada.");
                }
                break;

            case 3:
                continuar = false;
                alert("Gracias por usar ReadyTrip. ¡Hasta la próxima!");
                break;

            default:
                alert("Opción no válida. Elegí 1, 2 o 3.");
        }

        if (continuar) {
            continuar = confirm("¿Querés volver al menú principal?");
        }
    }
}
