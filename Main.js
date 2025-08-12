let celsius = prompt("Ingresa la temperatura en grados Celsius");

while (isNaN(Number(celsius)) || celsius.trim() === "") { // quitar espacios en blanco digitados por el usuario
    alert("Ingresa un valor numérico válido.");
    celsius = prompt("Ingresa la temperatura en grados Celsius:");
}

celsius = Number(celsius);

let fahrenheit = (celsius * 9 / 5) + 32;
let kelvin = celsius + 273.15;

console.log("La temperatura en grados Fahrenheit es: " + fahrenheit);
console.log("La temperatura en grados Kelvin es: " + kelvin);

document.getElementById("resultados").innerHTML = `
    <p>Temperatura en Kelvin: <strong>${kelvin}</strong></p>
    <p>Temperatura en Fahrenheit: <strong>${fahrenheit}</strong></p>
`;
