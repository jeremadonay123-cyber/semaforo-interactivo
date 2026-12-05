SEMÁFORO INTERACTIVO

Proyecto en Angular y CSS con tres luces: roja, amarilla y verde.
Cada botón cambia el estado del semáforo mediante ngSwitch y ngSwitchCase.
Solo una luz permanece encendida a la vez.

PÁGINA PUBLICADA

https://jeremadonay123-cyber.github.io/semaforo-interactivo/

GitHub Actions compila y publica la página al subir cambios a main.
El flujo está en .github/workflows/deploy.yml.

REQUISITOS

Node.js 24 LTS, que incluye npm.
Visual Studio Code es opcional; puede utilizarse cualquier editor.

CÓMO ABRIR EL PROYECTO

1. Abrir una terminal dentro de la carpeta semaforo-angular.
2. Ejecutar npm install para instalar las dependencias.
3. Ejecutar npm start para iniciar el servidor.
4. Abrir http://127.0.0.1:4200 en el navegador.

Para generar la aplicación compilada, ejecutar npm run build.

ARCHIVOS PRINCIPALES

src/app/app.component.ts: guarda la variable estado y el método cambiarEstado().
src/app/app.component.html: contiene las luces, ngSwitch y los tres botones.
src/app/app.component.css: define el diseño y los colores.
src/main.ts: inicia Angular.
src/styles.css: define los estilos generales.

FUNCIONAMIENTO

El estado inicial es rojo. Cada botón llama a cambiarEstado() con un color.
ngSwitch compara ese estado con los tres ngSwitchCase y muestra la luz
encendida correspondiente. Las otras dos luces permanecen apagadas.

COMPROBACIÓN

Pulsar Amarillo, Verde y Rojo. Verificar que en cada caso solo se encienda
la luz seleccionada y que el texto del estado actual coincida con ella.
