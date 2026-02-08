


// let verduras = [5, 12, 8, 20, 3, 15];



// verduras.forEach(numero => console.log(numero * 2));

// let dobles = verduras.map(numero => numero * 10);
// console.log(dobles);

// let mayor = verduras.filter(numero => numero >= 10);
// console.log(mayor);


// let suma = verduras.reduce((acumulador, numero) => acumulador + numero, 0);
// console.log(suma);


// let sumaRe = verduras.reduceRight((acumulador, numero) => acumulador + numero, 0);
// console.log(sumaRe);


// let mayorestres = verduras.every(verdura => verdura >= 3);
// console.log(mayorestres)


// let menorCinco = verduras.some(verdura => verdura < 5);
// console.log(menorCinco);



//----------------------------------------------------------------------





// let numeros = [4, 7, 2, 9, 12, 5, 8];


// numeros.forEach(numero => console.log(numero * 3));

// console.log("\n");
// console.log("\n");

// let cuadrados = numeros.map(numero => numero ** 2);
// console.log(cuadrados);

// console.log("\n")

// let mayoresSeis = numeros.filter(numero => numero > 6);
// console.log(mayoresSeis);

// console.log("\n");


// let suma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);

// console.log(suma);


// console.log("\n");


// let resultado = numeros.reduceRight((acumulador, numero) => acumulador + numero.toString(), "");

// console.log(resultado);


// console.log("\n");


// let todosMayores = numeros.every(numero => numero > 1);
// console.log(todosMayores);

// console.log("\n");


// let numDoce = numeros.some(numero => numero === 12);
// console.log(numDoce);





//----------------------------------------------------------------------



// let edades = [10, 17, 29];
// edades.forEach(edad => console.log(edad + 5));


// console.log("\n");
// console.log("\n");


// let precios = [10, 20, 30, 40, 50];
// console.log(precios);
// console.log("\n");
// let descuento = precios.map(precio => precio - (precio * 0.20));
// console.log(descuento);



//----------------------------------------------------------------------



// let productos = [12, 5, 30, 8, 25, 3, 18];
// console.log(productos);

// let mayoresDiez = productos.filter(producto => producto >= 10);
// console.log(mayoresDiez);




//----------------------------------------------------------------------




// let ventas = [120, 340, 280, 500, 150, 400, 310];


// let totalVentas = ventas.reduce((suma, contenedor) => suma + contenedor, 0);
// console.log("El total de ventas de la semana es:", totalVentas);



// let promedio = totalVentas / ventas.length;
// console.log("El promedio diario de ventas es:", promedio); 


//----------------------------------------------------------------------



// let datos = [7, 2, 9, 4];


// let cadenaInvertida = datos.reduceRight((acumulador, numero) => {
//     return acumulador + numero.toString();
// }, "");

// console.log(cadenaInvertida);

// console.log("\n");

// let restaDerecha = datos.reduceRight((contener, restar) => contener - restar);
// console.log(restaDerecha);

// console.log("\n");


// let invertidoConReduce = datos.reduceRight((contenedor, num) => { 
//     return[...contenedor, num] },[]);
// console.log(invertidoConReduce);



//----------------------------------------------------------------------



// let letras = ["H", "T", "M", "L"];


// let palabraInvertida = letras.reduceRight((contenedor, letra) => contenedor + letra, "");
// console.log(palabraInvertida);



//----------------------------------------------------------------------



// let edades = [3, 5, 3, 20, 30, 50, 90];

// let mayorEdad = edades.every((edad) => edad >= 18);
// console.log(mayorEdad);


//----------------------------------------------------------------------


// let temperaturas = [14, 22, 19, 30, 16, 25];

// let haceCalor = temperaturas.some((temperatura) => temperatura >= 28);
// console.log("¿Hay algún día caluroso?:", haceCalor);



















