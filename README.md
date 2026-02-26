Requisitos
Node.js (recomendado: 18+)
npm (viene con Node)

1) instalacion de dependencias
npm install

2) Levantar el mock (API / “base de datos”)
El proyecto consume servicios simulados. Debes levantar el mock antes de usar la app.

https://github.com/lafise/mobile-frontend-challenge-mock

Ejecuta el mock server (elige el script que exista en tu package.json): 
npm run mock
npm run json-server

3) Ejecutar el proyecto en modo desarrollo
npm run dev

4) Notas importantes
Si la app no muestra datos, normalmente es porque el mock no está corriendo o la URL/puerto no coincide.
Si cambias rutas de páginas, recuerda que en Next.js (pages router) la ruta depende del nombre del archivo dentro de pages/.
Para imágenes/iconos en public/, se usan rutas absolutas: src="/transactions.svg".