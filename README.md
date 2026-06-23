# Evaluación Final - Módulo 4: Programación Avanzada en JavaScript

Este proyecto consiste en una aplicación web interactiva que administra y consulta información de usuarios consumiendo un servicio web externo (API de pruebas). El desarrollo aplica los principios de la Programación Orientada a Objetos (POO), el control de eventos en el DOM y la asincronía en JavaScript.

## 🚀 Funcionalidades Especiales

La clase administradora de usuarios incluye métodos interactivos activados por botones en la interfaz gráfica:
1. **Listar Nombres**: Muestra la lista completa de usuarios registrados por consola.
2. **Buscar Información Básica**: Permite buscar a un usuario por su nombre completo a través de un cuadro de diálogo (`prompt`) y expone su `username` y `email`.
3. **Buscar Dirección Completa**: Desglosa de forma estructurada los campos anidados del objeto `address` (Calle, Suite, Ciudad, Código Postal y Geolocalización).
4. **Buscar Información Avanzada**: Muestra el teléfono, sitio web y los detalles completos de la empresa (`company`).
5. **Listar Compañías y Frases**: Lista todas las empresas comerciales junto con sus frases clave (*catchphrases*).
6. **Listar Ordenados Alfabéticamente**: Filtra y ordena los nombres de los usuarios de la A a la Z utilizando ordenamiento algorítmico nativo.

## 🛠️ Tecnologías Utilizadas

* **HTML5**: Estructuración de la interfaz de usuario con botones de control.
* **JavaScript (ES6+)**: Programación Orientada a Objetos mediante clases (`class`), iteraciones tradicionales, condicionales y manipulación dinámica.
* **XMLHttpRequest**: Objeto clásico utilizado para realizar solicitudes HTTP asíncronas y obtener la data de un endpoint remoto.
* **JSON**: Formato de intercambio de datos sincronizado con el servicio web JSONPlaceholder.

## 📦 Instrucciones de Ejecución

1. Descargue o clone este repositorio en tu máquina local.
2. Abre el archivo `index.html` directamente en tu navegador web (se recomienda usar la extensión *Live Server* en Visual Studio Code).
3. Abre las herramientas de desarrollo del navegador (Clic derecho -> **Inspeccionar** o presiona `F12`) y dirígete a la pestaña **Consola**.
4. Haz clic en cualquiera de los 6 botones de la pantalla para interactuar y observar los resultados de las peticiones en tiempo real.