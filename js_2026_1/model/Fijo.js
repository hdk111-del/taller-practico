
class Fijo extends Empleado {
    constructor(cc, nombre, direccion, email, telefono, sueldoBase, tipoBonificacion, tiempoContrato) {
       
        super(cc, nombre, direccion, email, telefono, sueldoBase, "Fijo", tipoBonificacion);
        this.tiempoContrato = tiempoContrato;
    }
}