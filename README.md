# Entrega Final - Programación Backend III

Proyecto **AdoptMe API** preparado para la Entrega Final de Programación Backend III.

## Alumno

**Eithan Skliarsky**

## Entregables incluidos

- Documentación Swagger del módulo **Users**.
- Documentación adicional del módulo **Adoptions**.
- Tests funcionales para todos los endpoints de `adoption.router.js`.
- Casos de éxito y de error.
- `Dockerfile`.
- `.dockerignore`.
- Configuración mediante variables de entorno.
- Instrucciones para construir y ejecutar la imagen Docker.
- Imagen publicada en Docker Hub.

## Endpoints de adopciones testeados

| Método | Ruta                       | Cobertura                                                                            |
| ------ | -------------------------- | ------------------------------------------------------------------------------------ |
| GET    | `/api/adoptions`           | Listado vacío y listado con datos                                                    |
| GET    | `/api/adoptions/:aid`      | Éxito, adopción inexistente e ID inválido                                            |
| POST   | `/api/adoptions/:uid/:pid` | Éxito, usuario inexistente, mascota inexistente, mascota ya adoptada e IDs inválidos |

## Requisitos

- Node.js 20 o superior.
- MongoDB ejecutándose localmente o una URL de MongoDB Atlas.
- Docker Desktop.

## Instalación local

Instalar las dependencias:

```bash
npm install

Podés crear un archivo .env tomando como referencia .env.example.

Variables disponibles:

PORT=8081
MONGO_URL=mongodb://localhost:27017/clase39-adopme
MONGO_TEST_URL=mongodb://localhost:27017/clase39-adopme-test

El proyecto utiliza una base de datos separada para los tests para evitar modificar los datos de desarrollo.

Ejecutar el proyecto
npm start

La API queda disponible en:

http://localhost:8081
Swagger

Con el proyecto ejecutándose, ingresar a:

http://localhost:8081/docs

La documentación Swagger incluye el módulo Users con los siguientes endpoints:

GET /api/users
GET /api/users/{uid}
PUT /api/users/{uid}
DELETE /api/users/{uid}

También se encuentran documentados los endpoints del módulo Adoptions.

Tests funcionales

Para ejecutar los tests:

npm test

Los tests se encuentran en:

test/adoptions.test.js

Los tests funcionales cubren todos los endpoints de adoption.router.js.

Actualmente se verifican los siguientes casos:

Obtener todas las adopciones.
Obtener una adopción existente.
Error al buscar una adopción inexistente.
Error con un ID de adopción inválido.
Crear una adopción correctamente.
Error cuando el usuario no existe.
Error cuando la mascota no existe.
Error cuando la mascota ya fue adoptada.
Error cuando los IDs de usuario o mascota son inválidos.

Resultado esperado:

10 passing
Docker
Construir la imagen
docker build -t eitommy/adoptme-backend:latest .
Ejecutar el contenedor usando MongoDB Atlas
docker run --name adoptme-api -p 8081:8081 \
  -e MONGO_URL="TU_MONGO_URL" \
  eitommy/adoptme-backend:latest
Ejecutar el contenedor usando MongoDB instalado localmente

En Docker Desktop para Windows o Mac se puede utilizar:

docker run --name adoptme-api -p 8081:8081 \
  -e MONGO_URL="mongodb://host.docker.internal:27017/clase39-adopme" \
  eitommy/adoptme-backend:latest

Si el puerto 8081 ya está siendo utilizado por otra instancia del proyecto, se puede ejecutar en otro puerto externo:

docker run --name adoptme-api -p 8082:8081 \
  -e MONGO_URL="mongodb://host.docker.internal:27017/clase39-adopme" \
  eitommy/adoptme-backend:latest

En ese caso, la API estará disponible en:

http://localhost:8082
Comprobar el funcionamiento del contenedor

Endpoint de prueba:

http://localhost:8082/health

Respuesta esperada:

{
  "status": "success",
  "message": "API running"
}

Swagger:

http://localhost:8082/docs
Docker Hub

La imagen Docker del proyecto fue publicada en Docker Hub.

Repositorio público:

https://hub.docker.com/r/eitommy/adoptme-backend

Para descargar la imagen:

docker pull eitommy/adoptme-backend:latest

Para ejecutarla:

docker run --name adoptme-api -p 8082:8081 \
  -e MONGO_URL="mongodb://host.docker.internal:27017/clase39-adopme" \
  eitommy/adoptme-backend:latest
Publicación de la imagen

Para iniciar sesión en Docker Hub:

docker login

Para construir la imagen:

docker build -t eitommy/adoptme-backend:latest .

Para publicarla:

docker push eitommy/adoptme-backend:latest
Estructura principal
.
├── Dockerfile
├── .dockerignore
├── .env.example
├── package.json
├── package-lock.json
├── README.md
├── src
│   ├── app.js
│   ├── server.js
│   ├── controllers
│   ├── dao
│   ├── docs
│   ├── dto
│   ├── repository
│   ├── routes
│   ├── services
│   └── utils
└── test
    └── adoptions.test.js
Tecnologías utilizadas
Node.js
Express
MongoDB
Mongoose
Swagger
Swagger UI Express
Mocha
Chai
Supertest
Docker
Notas

El Dockerfile utiliza Node.js 20 Alpine, instala las dependencias de producción y expone el puerto 8081.

La URL de conexión a MongoDB se obtiene mediante la variable de entorno MONGO_URL.

Los tests utilizan MONGO_TEST_URL, permitiendo trabajar con una base independiente de la utilizada por la aplicación.

La imagen Docker se encuentra publicada públicamente en Docker Hub bajo el repositorio:

eitommy/adoptme-backend