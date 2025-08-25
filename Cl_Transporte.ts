import Pasajero from "./Cl_Pasajero.js";

export default class Cl_Transporte {
    private totalCobrado: number = 0;
    private ctPasajeros: number = 0;
    private ctPasajerosNormales: number = 0;
    private ctPasajerosEstudiantes: number = 0;
    private static readonly COSTO_NORMAL: number = 1000;
    private static readonly COSTO_ESTUDIANTE: number = 500;
    private static readonly COSTO_CARNET: number = 100;
    public esFeriado: boolean = false; // Suponiendo que no es feriado por defecto 
    public presentaCarnet: boolean = false; // Suponiendo que no presenta carnet por defecto

    constructor() {}

    procesarPasajero(pasajero: Pasajero): void {
        if (pasajero.tipoPasajero === 1) {
            this.ctPasajerosNormales++;
        } else if (pasajero.tipoPasajero === 2) {
            this.ctPasajerosEstudiantes++;
        }
        this.ctPasajeros++;
        this.totalCobrado += this.calcularMontoPagar(pasajero);;
    }

    getTotalCobrado(): number {
        return this.totalCobrado;
    }

    getPrecioPromedio(): number {
        if (this.ctPasajeros <= 0) {
            return 0;
        } else {
            return this.totalCobrado / this.ctPasajeros;
        }
    }

    calcularPasajeroMasFrecuente(): string {
        if (this.ctPasajerosNormales > this.ctPasajerosEstudiantes) {
            return "Normal";
        } else if (this.ctPasajerosEstudiantes > this.ctPasajerosNormales) {
            return "Estudiante";
        } else {
            return "Iguales: Normal y Estudiante";
        }
    }

    calcularMontoPagar(pasajero: Pasajero): number {
        let costo: number = 0;
        if (pasajero.tipoPasajero === 1) { // Normal
            costo = Cl_Transporte.COSTO_NORMAL;
            if (this.esFeriado) {
                costo *= 1.5; // Incremento del 50%
            }
        } else if (pasajero.tipoPasajero === 2) { // Estudiante
            if (this.presentaCarnet) {
                costo = Cl_Transporte.COSTO_CARNET;
            } else {
                costo = Cl_Transporte.COSTO_ESTUDIANTE;
            }
        }
        return costo;
    }

}