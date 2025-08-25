import Pasajero from "./Cl_Pasajero.js";
class Cl_Transporte {
    constructor() {
        this.totalCobrado = 0;
        this.ctPasajeros = 0;
        this.ctPasajerosNormales = 0;
        this.ctPasajerosEstudiantes = 0;
        this.esFeriado = false; // Suponiendo que no es feriado por defecto 
        this.presentaCarnet = false; // Suponiendo que no presenta carnet por defecto
    }
    procesarPasajero(pasajero) {
        if (pasajero.tipoPasajero === 1) {
            this.ctPasajerosNormales++;
        }
        else if (pasajero.tipoPasajero === 2) {
            this.ctPasajerosEstudiantes++;
        }
        this.ctPasajeros++;
        this.totalCobrado += this.calcularMontoPagar(pasajero);
        ;
    }
    getTotalCobrado() {
        return this.totalCobrado;
    }
    getPrecioPromedio() {
        if (this.ctPasajeros <= 0) {
            return 0;
        }
        else {
            return this.totalCobrado / this.ctPasajeros;
        }
    }
    calcularPasajeroMasFrecuente() {
        if (this.ctPasajerosNormales > this.ctPasajerosEstudiantes) {
            return "Normal";
        }
        else if (this.ctPasajerosEstudiantes > this.ctPasajerosNormales) {
            return "Estudiante";
        }
        else {
            return "Iguales: Normal y Estudiante";
        }
    }
    calcularMontoPagar(pasajero) {
        let costo = 0;
        if (pasajero.tipoPasajero === 1) { // Normal
            costo = Cl_Transporte.COSTO_NORMAL;
            if (this.esFeriado) {
                costo *= 1.5; // Incremento del 50%
            }
        }
        else if (pasajero.tipoPasajero === 2) { // Estudiante
            if (this.presentaCarnet) {
                costo = Cl_Transporte.COSTO_CARNET;
            }
            else {
                costo = Cl_Transporte.COSTO_ESTUDIANTE;
            }
        }
        return costo;
    }
}
Cl_Transporte.COSTO_NORMAL = 1000;
Cl_Transporte.COSTO_ESTUDIANTE = 500;
Cl_Transporte.COSTO_CARNET = 100;
export default Cl_Transporte;
