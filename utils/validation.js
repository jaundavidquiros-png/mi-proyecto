
function isValidEmail(email) {

if (!email || typeof email !== "string") {
    return false;
}


const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return regex.test(email);
}

console.log("Prueba con vacío:", isValidEmail("")); // false
console.log("Prueba con email válido:", isValidEmail("user@example.com")); // true
console.log("Prueba con email inválido:", isValidEmail("userexample.com")); // false

module.exports = { isValidEmail };
