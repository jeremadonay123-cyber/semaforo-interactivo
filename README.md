# Semáforo interactivo

Proyecto en Angular y CSS que muestra un semáforo con luces roja, amarilla y verde. Tres botones permiten cambiar el estado mediante `ngSwitch` y `ngSwitchCase`. Solo una luz permanece encendida a la vez.

## Abrir la página publicada

[Ver el semáforo](https://jeremadonay123-cyber.github.io/semaforo-interactivo/).

GitHub Actions compila y publica la página al subir cambios a `main`. El flujo está en `.github/workflows/deploy.yml`.

## Requisitos

- Node.js 24 LTS, que incluye npm.
- Visual Studio Code es opcional; se puede usar cualquier editor.

## Ejecutar el proyecto

Abrir una terminal dentro de esta carpeta e instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm start
```

Abrir [http://127.0.0.1:4200](http://127.0.0.1:4200).

## Compilar

```bash
npm run build
```

La aplicación compilada se genera en `dist/`.

## Archivos principales

| Archivo | Función |
| --- | --- |
| `src/app/app.component.ts` | Guarda el estado y contiene el método `cambiarEstado()`. |
| `src/app/app.component.html` | Contiene las tres luces, `ngSwitch` y los botones. |
| `src/app/app.component.css` | Define el diseño y los colores del semáforo. |
| `src/main.ts` | Inicia Angular. |
| `src/styles.css` | Define los estilos generales de la página. |

## Funcionamiento

La variable `estado` comienza con el valor `rojo`. Al pulsar un botón, `cambiarEstado()` recibe el color seleccionado y actualiza esa variable. `ngSwitch` compara el estado con los tres `ngSwitchCase` y muestra el elemento que enciende la luz correspondiente. Las otras dos luces permanecen apagadas.

## Comprobación manual

1. Al abrir la aplicación, comprobar que la luz roja esté encendida.
2. Pulsar **Amarillo** y comprobar que solo se encienda la luz amarilla.
3. Pulsar **Verde** y comprobar que solo se encienda la luz verde.
4. Pulsar **Rojo** y comprobar que vuelva al estado inicial.

`node_modules/`, `dist/` y la caché `.angular/` se generan localmente y no se incluyen en el repositorio.
