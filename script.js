let datos = [];

function guardar() {
  let registro = {
    nombre: document.getElementById("nombre").value,
    tarea: document.getElementById("tarea").value,
    estado: document.getElementById("estado").value,
    trabajador: document.getElementById("trabajador").value,
    fecha: document.getElementById("fecha").value
  };

  datos.push(registro);

  generarExcel();
}

function generarExcel() {
  let contenido = "Nombre,Tarea,Estado,Trabajador,Fecha\n";

  datos.forEach(d => {
    contenido += `${d.nombre},${d.tarea},${d.estado},${d.trabajador},${d.fecha}\n`;
  });

  let blob = new Blob([contenido], { type: "text/csv" });
  let enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = "informe.csv";
  enlace.click();
}
