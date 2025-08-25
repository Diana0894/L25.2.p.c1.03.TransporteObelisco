export default class Cl_Pasajero {
    private _nombre: string;
    private _tipoPasajero: number; // 1=normal, 2=estudiante   

    constructor(n:string, t:number) {
        this._nombre = n;
        this._tipoPasajero = t;
    }
    
    public get nombre(): string {
        return this._nombre;
    }
    set nombre(value: string) {
        this._nombre = value;
    }
    public get tipoPasajero(): number {
        return this._tipoPasajero;
    }   
    set tipoPasajero(value: number) {
        this._tipoPasajero = value;
    }


}