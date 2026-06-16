import Servicio from "./Servicio";

export default class Alineacion extends Servicio{
 private llantas: number;

 constructor(id: number, cliente: string,
 vehiculo: string,
 costo: number,
 llantas: number
 ){
 super(id, cliente, vehiculo, costo);
 this.llantas = llantas;
 }

 override obtenerDescripcion(): string {
 return `Alineacion de ${this.llantas} llantas`;
 }
}