# BancoXYZ — Prueba Técnica Front-End

Aplicación web de banca digital desarrollada con **React**, **TypeScript**, **Vite** y **Tailwind CSS**, organizada bajo **Screaming Architecture** por dominios de negocio (`auth`, `balance`, `transfers`).

**Demo en vivo (Vercel):** [https://banco-xyz-pied.vercel.app/](https://banco-xyz-pied.vercel.app/)

---

## Stack Tecnológico

- **UI & Framework:** React 19, TypeScript, Vite 8
- **Enrutamiento:** React Router DOM 7
- **Estilos e Iconografía:** Tailwind CSS v4 (`@tailwindcss/vite`), Heroicons (`@heroicons/react`)
- **Pruebas Unitarias:** Jest 30, React Testing Library, `ts-jest`, `jest-environment-jsdom`
- **Gestor de paquetes:** `pnpm`

---

## Requisitos Previos

- **Node.js** (v20 o superior recomendado)
- **pnpm** (`npm install -g pnpm`)

---

## Instalación y Configuración

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   pnpm install
   ```

2. **Configurar las variables de entorno:**
   Crea o verifica el archivo `.env` en la raíz del proyecto con las rutas de los endpoints (por defecto apuntan al proxy local de Vite para evitar errores de CORS):
   ```env
   VITE_API_LOGIN_URL=/api/login
   VITE_API_BALANCE_URL=/api/balance
   VITE_API_TRANSFER_URL=/api/transfer
   VITE_API_TRANSFER_LIST_URL=/api/transfer-list
   ```
   > En desarrollo y preview, [vite.config.ts](vite.config.ts) (`createApiProxy`) redirige `/api/*` hacia los microservicios en AWS API Gateway, ordenando las rutas por especificidad para evitar colisiones de prefijos (`/api/transfer-list` antes que `/api/transfer`). En producción sobre Vercel, [vercel.json](vercel.json) replica estos `rewrites` junto con el fallback SPA hacia `index.html`.

---

## Scripts Disponibles

| Comando | Descripción |
| :--- | :--- |
| `pnpm dev` | Inicia el servidor de desarrollo con HMR y proxy local. |
| `pnpm run build` | Verifica tipos (`tsc -b`) y genera el bundle de producción (`vite build`). |
| `pnpm run preview` | Sirve localmente la build de producción con el proxy configurado. |
| `pnpm test` | Ejecuta toda la suite de pruebas unitarias con Jest. |
| `pnpm run test:watch` | Ejecuta Jest en modo interactivo (`--watch`). |
| `pnpm run test:coverage` | Ejecuta las pruebas y genera el reporte de cobertura. |
| `pnpm run lint` | Ejecuta ESLint sobre el proyecto. |

---

## Usuarios de Prueba

Para iniciar sesión en `/login` puedes usar cualquiera de las credenciales de prueba configuradas en la API:

| Email | Password | ID | Nombre |
| :--- | :--- | :--- | :--- |
| `gabriel@topaz.com` | `1111` | 1 | Gabriel Topaz |
| `alejo@topaz.com` | `2222` | 2 | Alejo Topaz |
| `wilson@topaz.com` | `3333` | 3 | Wilson Topaz |

---

## Arquitectura y Estructura del Proyecto

El código sigue **Screaming Architecture**: las carpetas principales reflejan los dominios de negocio de la aplicación en lugar de agrupar todo por tipo técnico. Cada *feature* encapsula sus propios servicios, *custom hooks*, componentes, páginas y pruebas unitarias.

```text
src/
├── api/                                # Configuración transversal de red y tipos de API
│   ├── env.ts                          # Variables de entorno tipadas
│   ├── index.ts                        # Gestión de headers y token Bearer
│   └── types/index.ts                  # Interfaces y enums de request/response
├── app/                                # Punto de entrada de vistas globales y enrutamiento
│   ├── Landing.tsx                     # Página pública de bienvenida (/)
│   └── router/
│       ├── ProtectedRoute.tsx          # Guard genérico basado en <Outlet />
│       └── index.tsx                   # Definición de rutas públicas, privadas y fallback
├── features/
│   ├── auth/                           # Dominio de autenticación
│   │   ├── autService.ts               # Llamada a POST /login y limpieza de sesión
│   │   ├── components/LoginForm.tsx    # Formulario de login con validación
│   │   ├── context/authContext.tsx     # Estado global de sesión (token, user, login, logout)
│   │   └── pages/LoginPage.tsx         # Vista /login
│   ├── balance/                        # Dominio de saldo
│   │   ├── balanceService.ts           # Llamada a GET /balance
│   │   ├── components/BalanceCard.tsx  # Tarjeta de saldo con skeleton y reintento
│   │   ├── hooks/useBalance.ts         # Custom hook para consultar/refrescar el saldo
│   │   └── pages/BalancePage.tsx       # Vista privada /balance (inicio tras login)
│   └── transfers/                      # Dominio de transferencias
│       ├── transferService.ts          # Llamadas a POST /transfer y GET /transferList
│       ├── components/
│       │   ├── TransferFilters.tsx     # Filtros por destinatario, monto y fecha
│       │   ├── TransferForm.tsx        # Formulario para transferencia inmediata o programada
│       │   └── TransferTable.tsx       # Listado responsivo (cards en móvil / tabla en desktop)
│       ├── hooks/
│       │   ├── useCreateTransfer.ts    # Custom hook para crear/programar transferencias
│       │   └── useTransfers.ts         # Custom hook para listar transferencias
│       └── pages/
│           ├── CreateTransferPage.tsx  # Vista privada /transfer/new
│           └── TransferPage.tsx        # Vista privada /transfer
└── shared/                             # Primitivas UI reutilizables agnósticas al negocio
    └── components/
        ├── BancoLogo.tsx
        ├── Button.tsx
        ├── DashboardLayout.tsx         # Shell compartido con sidebar y <Outlet />
        └── Input.tsx
```

---

## Decisiones Técnicas Clave

- **Enrutamiento y protección de rutas:** [`AuthProvider`](src/features/auth/context/authContext.tsx) envuelve a [`Router`](src/app/router/index.tsx). Las rutas privadas (`/balance`, `/transfer`, `/transfer/new`) están protegidas mediante [`ProtectedRoute`](src/app/router/ProtectedRoute.tsx) y comparten [`DashboardLayout`](src/shared/components/DashboardLayout.tsx) usando `<Outlet />`. Un usuario autenticado que intente acceder a `/login` es redirigido automáticamente a `/balance`, y uno no autenticado que intente entrar a rutas privadas es redirigido a `/login`.
- **Consumo de microservicios:** cada dominio cuenta con su propio servicio y *custom hooks* (`useBalance`, `useTransfers`, `useCreateTransfer`) para manejar carga, errores, reintentos y limpieza segura en desmontaje, evitando sobrecargar el `AuthContext` con estado de servidor.
- **Reglas de negocio en transferencias:**
  - Las transferencias del **mismo día** validan que el monto no supere el saldo disponible obtenido desde `useBalance`.
  - Las transferencias **programadas para una fecha futura** permiten montos superiores al saldo actual, mostrando un aviso informativo al usuario.
  - El listado de transferencias realiza el filtrado en cliente (`useMemo`) por **nombre del destinatario**, **monto** y **fecha**.

---

## Documentación de Endpoints (Referencia API)

- **Autenticación (`POST /login`):** `https://qf5k9fspl0.execute-api.us-east-1.amazonaws.com/default/login`
  - Request: `{ "email": "string", "password": "string" }`
  - Response: `{ "token": "string", "user": { "id": number, "name": "string", "email": "string" } }`
- **Obtener Saldo (`GET /balance`):** `https://2k0ic4z7s5.execute-api.us-east-1.amazonaws.com/default/balance`
  - Header: `Authorization: Bearer <TokenLogin>`
  - Response: `{ "currency": "string", "accountBalance": number }`
- **Transferencia Bancaria (`POST /transfer`):** `https://ofqx4zxgcf.execute-api.us-east-1.amazonaws.com/default/transfer`
  - Header: `Authorization: Bearer <TokenLogin>`
  - Request: `{ "value": number, "currency": "string", "payeerDocument": "string", "transferDate": "YYYY-MM-DD" }`
  - Response: `{ "status": "success" | "error" }`
- **Listar Transferencias (`GET /transferList`):** `https://n0qaa2fx3c.execute-api.us-east-1.amazonaws.com/default/transferList`
  - Header: `Authorization: Bearer <TokenLogin>`
  - Response real del servicio: `{ "message": "string", "transfers": [{ "value": number, "date": "YYYY-MM-DD", "currency": "string", "payeer": { "document": "string", "name": "string" } }] }`

---

## Disclaimer — Uso Responsable de Inteligencia Artificial

Durante el desarrollo de este proyecto se emplearon herramientas de Inteligencia Artificial como **asistente de productividad** para acelerar la generación de bases iniciales de código, plantillas de pruebas unitarias y redacción técnica, bajo los siguientes principios de ingeniería responsable:

- **Dirección y arquitectura humana:** todas las decisiones de arquitectura y diseño (adopción de *Screaming Architecture*, separación por dominios, estrategia de *server state* mediante *custom hooks*, enrutamiento protegido con `<Outlet />`, configuración de proxy local y reglas de negocio) fueron definidas, evaluadas y dirigidas por el desarrollador.
- **Revisión y modificación manual:** ninguna pieza generada por IA fue integrada sin inspección previa; el código base fue auditado, refactorizado y adaptado manualmente a los requisitos reales de la prueba técnica y del diseño visual objetivo.
- **Validación empírica e integridad de contratos:** los tipos, servicios y flujos de UI fueron contrastados directamente contra las respuestas reales de los endpoints (corrigiendo discrepancias respecto a la especificación inicial), validando además semántica HTML/accesibilidad, compilación estricta de TypeScript y ejecución de pruebas unitarias con Jest y React Testing Library.
- **Trazabilidad y control de calidad:** el desarrollo se ejecutó de forma incremental por funcionalidad mediante commits atómicos, asegurando que cada cambio cumpliera con el build y la suite de pruebas antes de avanzar.

