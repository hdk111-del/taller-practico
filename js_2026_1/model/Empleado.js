
class Empleado {
    constructor(cc, nombre, direccion, email, telefono, sueldoBase, tipoEmpleado, tipoBonificacion) {
        this.cc = cc;
        this.nombre = nombre;
        this.direccion = direccion;
        this.email = email;
        this.telefono = telefono;
        this.sueldoBase = parseFloat(sueldoBase);
        this.tipoEmpleado = tipoEmpleado;
        this.tipoBonificacion = tipoBonificacion;
    }

  
    calcularSueldoTotal() {
        let porcentajeBono = 0;
        if (this.tipoBonificacion === "A") porcentajeBono = 0.10;
        else if (this.tipoBonificacion === "B") porcentajeBono = 0.05;

        return this.sueldoBase + (this.sueldoBase * porcentajeBono);
    }
}