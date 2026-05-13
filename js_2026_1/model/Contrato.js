
class Contrato extends Empleado {
    constructor(cc, nombre, direccion, email, telefono, sueldoBase, tipoBonificacion, tiempoContrato) {
        
        super(cc, nombre, direccion, email, telefono, sueldoBase, "Contrato", tipoBonificacion);
        this.tiempoContrato = tiempoContrato;
    }
}