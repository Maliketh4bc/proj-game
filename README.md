# Catálogo de videojuegos

Aplicación standalone de Angular 19 y TypeScript para listar, buscar por ID, filtrar por género y plataforma, crear y editar videojuegos. JSON Server 0.17.4 guarda los cambios en `db.json` mediante POST y PUT. El formulario muestra los errores de validación y ofrece un botón para limpiar los campos o cancelar la edición.

## Arranque local

1. Instala las dependencias con `npm ci`.
2. Ejecuta `npm run api` en una terminal para servir los datos en el puerto 3000.
3. Ejecuta `npm start` en otra terminal y abre <http://localhost:4200>.
4. Ejecuta `npm run build` para generar la versión de producción.

## Ramas y despliegue

- `main` contiene el formulario Template-driven y es la rama destinada a Production.
- `refactor/reactive-forms` contiene el formulario reactivo y es la rama destinada a Preview.

- [Vercel Production](https://proj-game-vert.vercel.app)
- [Vercel Preview](https://proj-game-ff0w401np-marcoalvarezarmijo-2062.vercel.app)

Vercel usa la raíz del repositorio, el preset Angular y la salida `dist/proj-game/browser`. El formulario se puede validar sin JSON Server. Para comprobar el guardado y la persistencia, arranca la API en local.

## Autoevaluación

1. **Fuente de verdad.** En la versión reactiva, los valores y estados se encuentran en el `FormGroup` y sus `FormControl`, definidos en TypeScript.
2. **Directivas.** `formControlName` enlaza cada campo con el control del grupo y sincroniza su valor con la vista.
3. **Estados.** `invalid` indica que falla una validación, `touched` indica que el usuario ha salido del campo y `dirty` indica que el usuario ha cambiado su valor en la interfaz.
4. **Revisión.** Git conserva las dos versiones, la Pull Request permite revisar sus diferencias y Preview permite probar la migración antes de integrarla en `main`.
