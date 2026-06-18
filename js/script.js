//nota minima de aprobacion
const notaMinima = 6;

//Referencias a elementos HTML
const txtNombre = document.getElementById("nombre");
const txtNota1 = document.getElementById("nota1");
const txtNota2 = document.getElementById("nota2");
const txtNota3 = document.getElementById("nota3");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

//Funcion para calcular el promedio
function calcularPromedio()
{
    let nombre = txtNombre.value.trim();

    let nota1 = parseFloat(txtNota1.value);

    let nota2 = parseFloat(txtNota2.value);

    let nota3 = parseFloat(txtNota3.value);

    if(nombre == "" || isNaN(nota1) || isNaN(nota2) || isNaN(nota3))
    {
        resultado.innerHTML = `
        
        <div class="alert alert-danger">
            Complete los campos 
         </div>

        `;

        return; //Para evitar que el codigo se siga ejecutando
    }    

   const promedio = (nota1 + nota2 + nota3)/3;

   let estado = promedio >= notaMinima ? "Aprobado" : "Reprobado"; //Operador Ternario

   /*
    if (promedio >= notaMinima)
    {
    estado = "Apobado";
    } 
    else
    {
    estado = "Reprobado";
    } 
   */ 

    //Escogemos el color del resultado segun si aprobo o no
    let color = "";
    if(estado === "Aprobado")
    {
    color = "success";
    }
    else
    {
        color = "warning";
    }

    //Inyectamos codido dentro del div resultado
    resultado.innerHTML = 
    `
    
    <div class="card border-${color}">
            <div class="card header bg-${color} text-white">
                Resultado
            </div>
            <div class="card-body">
                El estudiante ${nombre} tiene un promedio de ${promedio.toFixed(2)}. Por lo tanto se encuentra en estado ${estado}. 
            </div>
        </div>
    
    `;

}

//Agregamos un Event Listener al boton para que ejecute la funcion al recibir click

btnCalcular.addEventListener("click", calcularPromedio);