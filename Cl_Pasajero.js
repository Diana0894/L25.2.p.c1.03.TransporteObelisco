export default class Cl_Pasajero {
    constructor(n, t) {
        this._nombre = n;
        this._tipoPasajero = t;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(value) {
        this._nombre = value;
    }
    get tipoPasajero() {
        return this._tipoPasajero;
    }
    set tipoPasajero(value) {
        this._tipoPasajero = value;
    }
}
