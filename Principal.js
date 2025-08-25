/*
TRANSPORTE OBELISCO
La ruta de transporte OBELISCO desea registrar la información de los pasajeros para reportar
cierta información de interés. Los datos son: nombre, tipo pasajero (1=normal, 2=estudiante); El
pasaje cuesta Bs.1000. Para el pasajero normal, si es día feriado se le cobra un 50% de
incremento; los estudiantes pagan lo mismo todos los días, pero si presentan carnet sólo pagan
Bs.100. Se desea conocer: a) cuánto paga cada pasajero, b) Total cobrado, c) Precio promedio
que pagan los pasajeros, d) cual es el pasajero más frecuente.
La ruta de transporte OBELISCO informa que desean que se presente la salida, con el siguiente
formato, sobre la base de los siguientes datos:

(nombre, tipo pasajero)
(Miguel,1) (Ana,2) (Mery,1) (Pedro,2)

Falto indicar si es feriado o no,
y si los estudiantes presentan carnet o no
pero lo hemos incluido en la implementación.
*/
import Pasajero from "./Cl_Pasajero.js";
import Transporte from "./Cl_Transporte.js";
let transporte = new Transporte();
transporte.esFeriado = false; // cambiar a true para probar feriado
transporte.presentaCarnet = false; // cambiar a true para probar con carnet
let pasajero1 = new Pasajero("Miguel", 1);
let pasajero2 = new Pasajero("Ana", 2);
let pasajero3 = new Pasajero("Mery", 1);
let pasajero4 = new Pasajero("Pedro", 2);
transporte.procesarPasajero(pasajero1);
transporte.procesarPasajero(pasajero2);
transporte.procesarPasajero(pasajero3);
transporte.procesarPasajero(pasajero4);
const salida = document.getElementById("salida");
if (salida != null) {
    salida.innerHTML += `El pasajero con nombre ${pasajero1.nombre} pagará Bs.${transporte.calcularMontoPagar(pasajero1)}<br>`;
    salida.innerHTML += `El pasajero con nombre ${pasajero2.nombre} pagará Bs ${transporte.calcularMontoPagar(pasajero2)}<br>`;
    salida.innerHTML += `El pasajero con nombre ${pasajero3.nombre} pagará Bs ${transporte.calcularMontoPagar(pasajero3)}<br>`;
    salida.innerHTML += `El pasajero con nombre ${pasajero4.nombre} pagará Bs ${transporte.calcularMontoPagar(pasajero4)}<br>`;
    salida.innerHTML += `<br>`;
    salida.innerHTML += `Total cobrado Bs.${transporte.getTotalCobrado()}<br>`;
    salida.innerHTML += `Precio promedio que pagan los pasajeros: ${transporte.getPrecioPromedio()}<br>`;
    salida.innerHTML += `Pasajero más frecuente: ${transporte.calcularPasajeroMasFrecuente()}<br>`;
}
