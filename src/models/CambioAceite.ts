import Servicio from "./Servicio";

export default class cambioAceite extends Servicio{
 private litros: number;

 constructor(id: number, cliente: string,
 vehiculo: string,
 costo: number,
 litros: number
 ){
 super(id, cliente, vehiculo, costo);
 this.litros = litros;
 }

 override obtenerDescripcion(): string {
 return `Cambio de aceite (${this.litros} litros)`;
 } 
}