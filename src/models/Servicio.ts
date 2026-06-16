export default class Servicio {
    private id: number;
    private cliente: string;
    private vehiculo: string;
    private costo: number;

    constructor(id: number, cliente: string, vehiculo: string, costo: number) {
        this.id = id;
        this.cliente = cliente;
        this.vehiculo = vehiculo;
        this.costo = costo;
    }

    //getters
    public getId(): number {
        return this.id;
    }

    public getCliente(): string {
        return this.cliente;
    }

    public getVehiculo(): string {
        return this.vehiculo;
    }

    public getCosto(): number {
        return this.costo;
    }

    public obtenerDescripcion(): string {
        return "Servicio general";
    }
}