## Prueba Práctica para Desarrollador Front-End - BancoXYZ

**Objetivo:**
Desarrollar una aplicación web básica en React que incluya las funcionalidades esenciales descritas en el proyecto "BancoXYZ".

**Instrucciones:**
* Tendrás una semana para completar esta prueba.
* Utiliza React (sin frameworks como Next.js o Remix) para desarrollar la aplicación.
* Sube el código a un repositorio Git y comparte el enlace al finalizar.

---

### Requisitos de la Aplicación

1. **Configuración Inicial:**
   * **a.** Configura un nuevo proyecto React utilizando Create React App. (Se utilizo `pnpm create vite` ya que Create React App se encuentra DEPRECATED)
   * **b.** Asegúrate de que todas las dependencias necesarias estén listadas en el archivo `package.json`.
2. **Funcionalidad de Login:**
   * **a.** Implementa una pantalla de inicio de sesión funcional.
   * **b.** Permite que los usuarios inicien sesión usando un correo electrónico y una contraseña.
3. **Visualización del Saldo:**
   * **a.** Después de iniciar sesión, redirige a los usuarios a la página de inicio.
   * **b.** Crea un componente que muestre el saldo actual del usuario.
4. **Transferencias Bancarias:**
   * **a.** Implementa una pantalla donde los usuarios puedan realizar transferencias bancarias. Incluye campos para el monto de la transferencia y el destinatario.
   * **b.** Agrega la funcionalidad para programar transferencias para una fecha futura.
5. **Listado de Transferencias:**
   * **a.** Crea una pantalla que liste todas las transferencias realizadas. Incluye información como destinatario, monto y fecha.
   * **b.** Implementa la funcionalidad de filtrado por nombre del destinatario, monto y fecha.
6. **Pruebas Unitarias:**
   * **a.** Configura un entorno de pruebas utilizando Jest y React Testing Library.
   * **b.** Asegúrate de que las pruebas cubran casos importantes y se ejecuten correctamente.

---

### Criterios de Evaluación

* **Funcionalidad:** La aplicación cumple con todos los requisitos especificados.
* **Código:** Claridad, organización y buenas prácticas de codificación.
* **Interfaz de Usuario:** Diseño y usabilidad da la interfaz.
* **Pruebas:** Implementación y cobertura de pruebas unitarias.

**Commits en Git:**
* **Frecuencia:** Uso consistente de commits durante el desarrollo.
* **Claridad:** Mensajes de commit claros y descritivos que reflejen los cambios realizados.
* **Estructura:** Uso de commits atómicos que faciliten el seguimiento de las modificaciones en el código.

**Documentación:**
* Crea un archivo `README` en el repositorio Git con instrucciones sobre cómo instalar, ejecutar la aplicación y correr las pruebas.

**Entrega:**
* Envía el enlace del repositorio a: `mgsantos8@topazevolution.com`

¡Buena suerte y diviértete programando!

---

## Documentación de la API - BancoXYZ

### Endpoints de la API

#### 1. Autenticación
**`POST /login`**
Realiza el inicio de sesión del usuario.
* **API Endpoint:** `https://qf5k9fspl0.execute-api.us-east-1.amazonaws.com/default/login`

**Usuarios de prueba:**

| Email | Password | ID | Name |
| :--- | :--- | :--- | :--- |
| gabriel@topaz.com | 1111 | 1 | Gabriel Topaz |
| alejo@topaz.com | 2222 | 2 | Alejo Topaz |
| wilson@topaz.com | 3333 | 3 | Wilson Topaz |

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "token": "string",
  "user": {
    "id": 0,
    "name": "string",
    "email": "string"
  }
}
```

**Códigos de Estado (Status Codes):**
* **200 OK:** Inicio de sesión exitoso.
* **401 Unauthorized:** Credenciales inválidas.

---

#### 2. Obtener Saldo
**`GET /balance`**
Obtiene el saldo actual de la cuenta del usuario.
* **API Endpoint:** `https://2k0ic4z7s5.execute-api.us-east-1.amazonaws.com/default/balance`
* **Token:** `fake-jwt-token`

**Headers:**
```text
Authorization: Bearer <TokenLogin>
```

**Response:**
```json
{
  "currency": "string",
  "accountBalance": number
}
```

**Códigos de Estado (Status Codes):**
* **200 OK:** Saldo obtenido con éxito.
* **401 Unauthorized:** Token de autenticación inválido.

---

#### 3. Transferencia Bancaria
**`POST /transfer`**
Realiza una transferencia bancaria.
* **API Endpoint:** `https://ofqx4zxgcf.execute-api.us-east-1.amazonaws.com/default/transfer`
* **Token:** `fake-jwt-token`

**Headers:**
```text
Authorization: Bearer <TokenLogin>
```

**Request Body:**
```json
{
  "value": number,
  "currency": "string",
  "payeerDocument": "string",
  "transferDate": "string" // Formato: YYYY-MM-DD
}
```

**Response:**
```json
{
  "status": "success" // o "error" dependiendo del resultado
}
```

**Códigos de Estado (Status Codes):**
* **200 OK:** Transferencia completada con éxito.
* **400 Bad Request:** Datos de transferencia inválidos.
* **401 Unauthorized:** Token de autenticación inválido.

---

#### 4. Listar Transferencias
**`GET /transferlist`**
Obtiene una lista de las transferencias realizadas por el usuario.
* **API Endpoint:** `https://n0qaa2fx3c.execute-api.us-east-1.amazonaws.com/default/transferList`

**Headers:**
```text
Authorization: Bearer <TokenLogin>
```

**Response:**
```json
[
  {
    "value": number,
    "date": "string", // Formato: YYYY-MM-DD
    "currency": "string",
    "payeer": {
      "document": "string",
      "name": "string"
    }
  }
]
```

**Códigos de Estado (Status Codes):**
* **200 OK:** Lista de transferencias obtenida con éxito.
* **401 Unauthorized:** Token de autenticación inválido.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
