// DEFINICIÓN DE LA CLASE ADMINISTRADORA DE USUARIOS
class AdministradorUsuarios {
    
    constructor() {
        // Inicializamos la propiedad de clase para guardar el arreglo de usuarios
        this.usuarios = null;
        
        // Guardamos la referencia de 'this' para poder usarla dentro de la función de respuesta
        var miInstancia = this;
        
        // Endpoint oficial solicitado en la evaluación
        var url = "https://jsonplaceholder.typicode.com/users";
        
        // 1. Instanciamos el objeto de conexión clásico XMLHttp
        var xhr = new XMLHttpRequest();
        
        // 2. Preparamos una petición síncrona/asíncrona de tipo GET
        xhr.open("GET", url, true);
        
        // 3. Monitoreamos el estado del canal de comunicación
        xhr.onreadystatechange = function() {
            // readyState 4 = Completado | status 200 = OK exitoso
            if (xhr.readyState === 4 && xhr.status === 200) {
                // Almacenamos los datos mapeados en formato de objeto local
                miInstancia.usuarios = JSON.parse(xhr.responseText);
                console.log("¡Estructura de datos JSON sincronizada exitosamente en el constructor!");
            }
        };
        
        // 4. Despachamos la solicitud al servidor externo
        xhr.send();
    }

    // MÉTODO 1: Imprimir listado simple de todos los nombres
    listarNombres() {
        console.log("--- LISTA GENERAL DE NOMBRES DE USUARIOS ---");
        for (var i = 0; i < this.usuarios.length; i++) {
            console.log("- " + this.usuarios[i].name);
        }
    }

    // MÉTODO 2: Mostrar información básica (username y email)
    buscarInformacionBasica(nombreBuscar) {
        var encontrado = false;
        console.log("--- BUSCANDO INFORMACIÓN BÁSICA DE: " + nombreBuscar + " ---");
        
        for (var i = 0; i < this.usuarios.length; i++) {
            if (this.usuarios[i].name.toLowerCase() === nombreBuscar.toLowerCase()) {
                console.log("Username: " + this.usuarios[i].username);
                console.log("Correo (Email): " + this.usuarios[i].email);
                encontrado = true;
                break;
            }
        }
        
        if (encontrado === false) {
            console.log("Usuario '" + nombreBuscar + "' no se encuentra registrado.");
        }
    }

    // MÉTODO 3: Desglosar la dirección completa (Campos anidados del objeto 'address')
    buscarDireccion(nombreBuscar) {
        var encontrado = false;
        console.log("--- BUSCANDO DIRECCIÓN DE: " + nombreBuscar + " ---");
        
        for (var i = 0; i < this.usuarios.length; i++) {
            if (this.usuarios[i].name.toLowerCase() === nombreBuscar.toLowerCase()) {
                var dir = this.usuarios[i].address;
                console.log("Calle (Street): " + dir.street);
                console.log("Suite: " + dir.suite);
                console.log("Ciudad (City): " + dir.city);
                console.log("Código Postal (Zipcode): " + dir.zipcode);
                // Extraemos la geolocalización que viene dentro de dir.geo
                console.log("Geolocalización -> Latitud: " + dir.geo.lat + " | Longitud: " + dir.geo.lng);
                encontrado = true;
                break;
            }
        }
        
        if (encontrado === false) {
            console.log("Usuario '" + nombreBuscar + "' no se encuentra registrado.");
        }
    }

    // MÉTODO 4: Información avanzada (phone, website y sub-objeto "company")
    buscarInformacionAvanzada(nombreBuscar) {
        var encontrado = false;
        console.log("--- BUSCANDO INFORMACIÓN AVANZADA DE: " + nombreBuscar + " ---");
        
        for (var i = 0; i < this.usuarios.length; i++) {
            if (this.usuarios[i].name.toLowerCase() === nombreBuscar.toLowerCase()) {
                var u = this.usuarios[i];
                console.log("Teléfono (Phone): " + u.phone);
                console.log("Sitio Web (Website): " + u.website);
                console.log(">> Detalles Corporativos <<");
                console.log("   Nombre Empresa: " + u.company.name);
                console.log("   Frase Comercial (CatchPhrase): " + u.company.catchPhrase);
                console.log("   Segmento (BS): " + u.company.bs);
                encontrado = true;
                break;
            }
        }
        
        if (encontrado === false) {
            console.log("Usuario '" + nombreBuscar + "' no se encuentra registrado.");
        }
    }

    // MÉTODO 5: Listar todas las compañías con sus catchphrases correspondientes
    listarCompaniasYFrases() {
        console.log("--- COMPAÑÍAS Y SUS FRASES CLAVE (CATCHPHRASE) ---");
        for (var i = 0; i < this.usuarios.length; i++) {
            var comp = this.usuarios[i].company;
            console.log("Empresa: " + comp.name + " -> Frase: \"" + comp.catchPhrase + "\"");
        }
    }

    // MÉTODO 6: Clonar arreglo de nombres y ordenarlos alfabéticamente (.sort)
    listarNombresOrdenados() {
        console.log("--- LISTA DE NOMBRES ORDENADOS ALFABÉTICAMENTE ---");
        
        var nombresTemporales = [];
        for (var i = 0; i < this.usuarios.length; i++) {
            nombresTemporales.push(this.usuarios[i].name);
        }
        
        // El método sort ordena alfabéticamente las cadenas de texto de la A a la Z
        nombresTemporales.sort();
        
        for (var j = 0; j < nombresTemporales.length; j++) {
            console.log("- " + nombresTemporales[j]);
        }
    }
}

// INSTANCIACIÓN DE LA CLASE Y CONTROLADORES DE EVENTOS HTML

// Instanciamos el objeto global administrador
var coreAdmin = new AdministradorUsuarios();

// Función de control para asegurar que los datos bajaron del servidor antes de pulsar
function comprobarCargaExitosa() {
    if (coreAdmin.usuarios === null) {
        alert("Sincronizando con el servidor. Reintenta en 1 segundo.");
        return false;
    }
    return true;
}

// Funciones globales conectadas a los botones 'onclick' de tu index.html
function ejecutarListarNombres() {
    if (comprobarCargaExitosa()) coreAdmin.listarNombres();
}

function ejecutarBuscarBasico() {
    if (comprobarCargaExitosa()) {
        var nombre = prompt("Ingrese nombre completo (Ej: Leanne Graham):");
        if (nombre) coreAdmin.buscarInformacionBasica(nombre);
    }
}

function ejecutarBuscarDireccion() {
    if (comprobarCargaExitosa()) {
        var nombre = prompt("Ingrese nombre completo para ver la dirección (Ej: Ervin Howell):");
        if (nombre) coreAdmin.buscarDireccion(nombre);
    }
}

// Ejecutor para información avanzada
function ejecutarBuscarAvanzado() {
    if (comprobarCargaExitosa()) {
        var nombre = prompt("Ingrese nombre completo para información avanzada (Ej: Clementine Bauch):");
        if (nombre) coreAdmin.buscarInformacionAvanzada(nombre);
    }
}

function ejecutarListarCompanias() {
    if (comprobarCargaExitosa()) coreAdmin.listarCompaniasYFrases();
}

function ejecutarListarOrdenados() {
    if (comprobarCargaExitosa()) coreAdmin.listarNombresOrdenados();
}