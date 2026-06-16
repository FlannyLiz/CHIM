//Componente para el formulario del usuario y dar de alta un servicio
//Se define una propiedad
type Props = {
 cliente: string;
 setCliente: (valor: string) => void;

 vehiculo: string;
 setVehiculo:(valor: string) => void;

 costo: string;
 setCosto: (valor: string) => void;

 tipo: string;
 setTipo: (valor: string) => void;

 registrarServicio: () => void; 
}

export default function ServiceForm({
 cliente,
 setCliente,

 vehiculo,
 setVehiculo,

 costo,
 setCosto,

 tipo,
 setTipo,

 registrarServicio
 }: Props){
 return(
 <div className="card">
 <h2>Registrar Servicio</h2>
 <div className="form-group">
 <label>Cliente:</label>
 <input className="input"
 type="text" 
 value = {cliente}
 onChange={(e)=>setCliente(e.target.value)}
 /> 
 </div>
 <div className="form-group">
 <label>Vehiculo:</label>
 <input className="input"
 type="text" 
 value = {vehiculo}
 onChange={(e)=>setVehiculo(e.target.value)}
 /> 
 </div>
 <div className="form-group">
 <label>Costo:</label>
 <input className="input"
 type="text" 
 value = {costo}
 onChange={(e)=>setCosto(e.target.value)}
 /> 
 </div>
 <div className="form-group">
 <label>Servicio:</label>
 <select className="select"
 value={tipo}
 onChange={(e)=>setTipo(e.target.value)}>
 <option value="alineacion">Alineacion</option>
 <option value="aceite">Cambio Aceite</option>
 <option value="motor">Reparacion Motor</option> 
 </select> 
 </div>
 <button className="btn" onClick={registrarServicio}>
 Registrar Servicio
 </button>
 </div>
 );
}