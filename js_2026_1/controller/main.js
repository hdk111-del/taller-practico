

function crearEmpleado() {
   
    const cc = document.getElementById("documentoId").value;
    const nombreCompleto = document.getElementById("nombreId").value + " " + document.getElementById("apellidosId").value;
    const email = document.getElementById("emailId")?.value || "contacto@drapps.co";
    const sueldo = document.getElementById("sueldoId").value;
    const tipoE = document.getElementById("tipoEmpleadoId").value;
    const bono = document.getElementById("tipoBonificacionId").value;

    let nuevo;

    
    if (tipoE === "Fijo") {
        nuevo = new Fijo(cc, nombreCompleto, "Cra 40 vía al mar", email, "3153801813", sueldo, bono, "Indefinido");
    } else {
        nuevo = new Contrato(cc, nombreCompleto, "Cra 40 vía al mar", email, "3153801813", sueldo, bono, "6 meses");
    }

   
    let empleados = JSON.parse(localStorage.getItem("empleados_drapps")) || [];
    empleados.push(nuevo);
    localStorage.setItem("empleados_drapps", JSON.stringify(empleados));

    listarEmpleados(); 
    document.getElementById("formEmpleado").reset();
}

function listarEmpleados() {
    const empleados = JSON.parse(localStorage.getItem("empleados_drapps")) || [];
    const tbody = document.getElementById("listaEmpleados");
    const totalDiv = document.getElementById("totalNominaId");

    tbody.innerHTML = "";
    let acumuladoNomina = 0;

    empleados.forEach((emp, index) => {
       
        const temp = new Empleado(emp.cc, emp.nombre, emp.direccion, emp.email, emp.telefono, emp.sueldoBase, emp.tipoEmpleado, emp.tipoBonificacion);
        
        const sueldoFinal = temp.calcularSueldoTotal();
        acumuladoNomina += sueldoFinal;

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${temp.cc}</td>
                <td>${temp.nombre}</td>
                <td>${temp.direccion}</td>
                <td>${temp.email}</td>
                <td>${temp.telefono}</td>
                <td>$${temp.sueldoBase.toLocaleString()}</td>
                <td><span class="badge ${temp.tipoEmpleado === 'Fijo' ? 'bg-primary' : 'bg-success'}">${temp.tipoEmpleado}</span></td>
                <td>${temp.tipoBonificacion}</td>
                <td class="text-center"><button class="btn btn-warning btn-sm">Actualizar</button></td>
                <td class="text-center"><button class="btn btn-danger btn-sm" onclick="eliminarEmpleado(${index})">Eliminar</button></td>
            </tr>
        `;
    });

    totalDiv.innerText = `$ ${acumuladoNomina.toLocaleString()}`;
}

function eliminarEmpleado(index) {
    if(confirm("¿Seguro que deseas eliminar este empleado?")) {
        let empleados = JSON.parse(localStorage.getItem("empleados_drapps")) || [];
        empleados.splice(index, 1);
        localStorage.setItem("empleados_drapps", JSON.stringify(empleados));
        listarEmpleados();
    }
}