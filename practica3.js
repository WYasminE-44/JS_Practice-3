let contador = 0;
let opcion;

do {
    opcion = parseInt(prompt(
        "Valor actual del contador: " + contador + "\n" +
        "--- MENÚ INTERACTIVO ---\n" +
        "1. Incrementar contador\n" +
        "2. Decrementar contador\n" +
        "4. Salir\n" +
        "Seleccione una opción:"
    ));


    switch (opcion) {
        case 1:
            contador++;
            alert("Contador incrementado.");
            break;
        case 2:
            contador--; 
            alert("Contador decrementado.");
            break;
        case 4:
            alert("Saliendo del programa... ¡Adiós!");
            break;
        default:
            alert("Opción no válida. Intenta de nuevo.");
            break;
    }

} while (opcion !== 4);