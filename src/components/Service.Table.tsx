import Servicio from "../models/Servicio";

type Props = {
 servicios: Servicio[];
 eliminarServicio: (id: number) => void;
}
export default function ServiceTable(
 {
 servicios,
 eliminarServicio
 }: Props){

 return(
 <div className="card">
 <h2 className="subtitle">
 Servicios Registrados
 </h2>
 <table className="table">
 <thead>
 <tr>
 <th>Cliente</th>
 <th>Vehiculo</th>
 <th>Descripcion</th>
 <th>Costo</th>
 <th>Accion</th>
 </tr>
 </thead>
 <tbody>
 {
servicios.map(
item => (
 <tr key={item.getId()}>
 <td>{item.getCliente()}</td>
 <td>{item.getVehiculo()}</td>
 <td>{item.obtenerDescripcion()}</td>
 <td>{item.getCosto()}</td>
 <td><button className="btn-delete"
 onClick={()=>eliminarServicio(
item.getId())}>
 Eliminar
 </button></td> </tr>
 )
 )

 }
 </tbody>
 </table>
 </div>
 );
 }