import Servicio from "./Servicio";

export default class ReparacionMotor extends Servicio{
 private piezas: number;

 constructor(id: number, cliente: string,
 vehiculo: string,
 costo: number,
 piezas: number
 ){
 super(id, cliente, vehiculo, costo);
 this.piezas = piezas;
 }

 override obtenerDescripcion(): string {
 return `Reparacion motor ${this.piezas} piezas`;
 }
}
