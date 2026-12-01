# AdoptMe API | Node.js, MongoDB y Docker

Proyecto académico final de Programación Backend III: API de adopción de mascotas con documentación OpenAPI, pruebas funcionales y empaquetado en Docker.

## Tecnologías

Node.js, Express, MongoDB, Mongoose, Swagger, Mocha, Chai, Supertest y Docker.

## Instalación local

Requisitos: Node.js 20 o superior y MongoDB local o Atlas.

```bash
git clone https://github.com/eitommy/EntregaFinal_BackendIII_Skliarsky.git
cd EntregaFinal_BackendIII_Skliarsky
npm install
```

Crear `.env` a partir de `.env.example`:

```dotenv
PORT=8081
MONGO_URL=mongodb://localhost:27017/clase39-adopme
MONGO_TEST_URL=mongodb://localhost:27017/clase39-adopme-test
```

```bash
npm start
```

- API: http://localhost:8081
- Swagger: http://localhost:8081/docs
- Health check: http://localhost:8081/health

## Endpoints documentados

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/users` | Listar usuarios |
| GET | `/api/users/{uid}` | Consultar usuario |
| PUT | `/api/users/{uid}` | Actualizar usuario |
| DELETE | `/api/users/{uid}` | Eliminar usuario |
| GET | `/api/adoptions` | Listar adopciones |
| GET | `/api/adoptions/{aid}` | Consultar adopción |
| POST | `/api/adoptions/{uid}/{pid}` | Crear adopción |

## Pruebas funcionales

```bash
npm test
```

Las pruebas de `test/adoptions.test.js` cubren casos exitosos, listados vacíos, IDs inválidos, recursos inexistentes y mascotas ya adoptadas. Usar una base de pruebas separada mediante `MONGO_TEST_URL`. El resultado esperado documentado en la entrega original es de 10 pruebas aprobadas.

## Docker

```bash
docker build -t eitommy/adoptme-backend:latest .
docker run --name adoptme-api -p 8081:8081 -e MONGO_URL="TU_MONGO_URL" eitommy/adoptme-backend:latest
```

Para MongoDB local en Docker Desktop, usar `mongodb://host.docker.internal:27017/clase39-adopme` como URL. Si el puerto 8081 está ocupado, utilizar `-p 8082:8081`.

Imagen publicada según la entrega original: [Docker Hub](https://hub.docker.com/r/eitommy/adoptme-backend).

```bash
docker pull eitommy/adoptme-backend:latest
```

## Arquitectura

`src/` contiene controladores, DAO, DTO, repositorios, servicios, rutas, documentación y utilidades. `test/` contiene las pruebas funcionales. La configuración de conexión se proporciona mediante variables de entorno; no publicar credenciales.

## Autor

Eithan Skliarsky — entrega final de Programación Backend III.
