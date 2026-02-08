// Ejercicio Uno: Crear el objeto con los días de la senama.

 const diasLetras = { 
   1: 'Lunecito',
    2: 'Martes',
    3: 'Miercoles',
    4: 'Jueves',
    5: 'Viernes',
    6: 'Sabado',
    7: 'Domingo',
    8: 'FMeriado',
};



 for (const [clave, valor] of Object.entries(diasLetras)) {
    console.log(`${clave}: ${valor}`);
 }


 console.log(diasLetras[3]);


// Ejercicio Uno: Objeto persona


const persona = {
    nombre: 'Ana',
    edad: 28,
    profesion: 'diseñadora'
};


console.log(persona)



// Ejercicio Dos: Objeto carro

const carro = {
    marca: 'Abarth',
    modelo: '500',
    ano: '500E',
    color: 'Red',
};


console.log(carro.color)




// Ejercicio Tres: Objeto notas


const notas = {
    matematicas: 4.5,
    historia: 3.8,
    ingles: 4.9,
};


for (const  [clave, valor] of Object.entries(notas)) {
    console.log(`${clave}: ${valor}`);
}


// Ejercicio Cuatro: Objeto producto



const producto = {
    nombre: 'zapato',
    precio: 45.000,
    stock: 100,
};

console.log(producto)

const valorTotal = producto.precio * producto.stock;
console.log('El valor total del inventario es: ' + valorTotal )


// Ejercicio Cinco: libro


const libro = { 
    titulo: 'Los 7 hábitos de la gente altamente efectiva',
    autor: 'Stephen R. Covey',
    anopublicacion: 1989,
}

if (libro.anopublicacion < 2000) {
    console.log('Es un libro antiguo');
} else {
    console.log('Es un libro moderno');
}


// ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//



// Ejercicios con Arrays


// Ejercicio Uno: Crear un array de frutas.


const frutas = ['Manzana', 'Banano', 'Naranja', 'Uva', 'Mango'];


frutas.push('Piña');
frutas.unshift('Fresa');
frutas.pop();

console.log(frutas);

console.log(frutas[0]);
console.log(frutas[4]);


// Ejercicio Tres: Recorrer un array

const numeros = [1, 2, 3, 4, 5];

for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);

}


let suma = 0;

for (let i = 0; i < numeros.length; i++) {
    suma = suma + numeros[i];
}

console.log('La suma total es: ' + suma);


// Ejercicio Cinco: Buscar en un array



const colores = ['Rojo', 'Azul', 'Verde', 'Amarillo', 'Negro']

if (colores.includes('Rojo')) {
    console.log('El color Rojo sí está');
} else {
    console.log('El color Rojo no está.');
}

















