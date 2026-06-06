let result = [];
let arregloInicial = [];
let hubocambio = true;
for (let i = 0; i<3; i++)
    result.push(parseFloat(prompt("Ingrese un numero")));
document.write("Arreglo inicial "+result);
while(hubocambio){
    hubocambio = false;
    for(let i = 0; i<result.length; i++){
        if(result[i] > result[i+1]){
            let temp = result[i];
            result[i] = result[i+1];
            result[i+1] = temp;
            hubocambio = true;
        }
    }
}
if(result[0] == result[result.length-1]){
    document.write("Los numeros ingresados son iguales<br>");
}
document.write("<br>Arreglo ordenado"+ result);
document.write("<br>Menor: "+ result[0] + " Mayor: " + result[result.length-1]);