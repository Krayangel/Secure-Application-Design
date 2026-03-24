# Secure Application Design

Este repositorio es mi proyecto para montar una aplicacion web sencilla con enfoque de seguridad usando:

- Spring Boot para el backend
- Apache para servir el frontend
- MongoDB Atlas para guardar usuarios

La idea es tener 2 servidores en AWS:

1. Servidor Apache: entrega HTML/CSS/JS.
2. Servidor Spring: expone APIs para register/login.

## Tecnologias usadas

- Java 17
- Maven
- Spring Boot 3.3.5
- Spring Data MongoDB
- BCrypt para hash de password
- MongoDB Atlas

## Arquitectura (resumen)

1. El navegador abre el frontend en Apache.
2. El frontend llama al backend Spring por HTTP/HTTPS.
3. El backend valida datos y guarda usuarios en MongoDB (`springarep`).

### Flujo de registro

1. El cliente envia `username` y `password`.
2. El backend hashea el password con BCrypt.
3. Se guarda el usuario en la coleccion `users`.

### Flujo de login

1. El cliente envia `username` y `password`.
2. El backend busca el usuario en MongoDB.
3. Compara password en texto con el hash guardado.
4. Responde `authenticated: true` o `false`.

## Estructura del proyecto

```text
src/main/java/app/
  SecureWebApplication.java
  controller/
    AuthController.java
    SecureController.java
  dto/
    LoginRequest.java
    RegisterRequest.java
  model/
    AppUser.java
  repository/
    AppUserRepository.java
  service/
    UserStoreService.java

src/main/resources/
  application.properties
  webroot/
    index.html
```

## Endpoints principales

### POST /api/auth/register

Body de ejemplo:

```json
{
  "username": "ana",
  "password": "12345678"
}
```

Respuesta de ejemplo:

```json
{
  "message": "User saved in MongoDB"
}
```

### POST /api/auth/login

Body de ejemplo:

```json
{
  "username": "ana",
  "password": "12345678"
}
```

Respuesta de ejemplo:

```json
{
  "authenticated": true
}
```

## Configuracion

En `application.properties` se usan estas variables:

- `PORT` (default 5000)
- `SSL_ENABLED`
- `SSL_KEY_STORE_TYPE`
- `SSL_KEY_STORE`
- `SSL_KEY_STORE_PASSWORD`
- `SSL_KEY_ALIAS`
- `MONGODB_URI`

Base de datos usada:

- `spring.data.mongodb.database=springarep`

## Como correr local

1. Compilar:

```bash
mvn clean package
```

2. Ejecutar:

```bash
mvn spring-boot:run
```

## Despliegue en AWS

### 1) Instancia backend (Spring)

En EC2 backend subi las carpetas:

- `classes`
- `dependency`

Y ejecuto:

```bash
java -cp "classes:dependency/*" app.SecureWebApplication
```

### 2) Instancia frontend (Apache)

Instalar/encender Apache:

```bash
sudo dnf install -y httpd
sudo systemctl enable httpd
sudo systemctl start httpd
```

Subir archivos frontend a:

```bash
/var/www/html
```

Permisos:

En el `config.js` del frontend se define la URL del backend.

## Pruebas rapidas

Registro:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"ana","password":"12345678"}'
```

Login:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"ana","password":"12345678"}'
```
