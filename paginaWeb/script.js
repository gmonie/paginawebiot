//Función que nos permite cambisr el color del fondo de la página aleatoriamente.
function cambiarColor() {
    // Generar color hexadecimal aleatorio
    const color = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');            
    // Aplicar el color al fondo
    document.body.style.backgroundColor = color;

}
