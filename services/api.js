function handleError(error) {
console.error("Error en la API:", error.message);
}

function fetchData(url) {
try {
    console.log(`Obteniendo datos desde ${url}...`);
    const data = { id: 1, name: "Producto de ejemplo" };
    console.log("Datos recibidos:", data);
} catch (error) {
    handleError(error);
}
}

fetchData("https://api.ejemplo.com/productos");
