# Junior-net: Arquitectura Monorepo

Este repositorio ha sido organizado siguiendo los estándares profesionales de 2026 para facilitar el trabajo en equipo y la escalabilidad.

## Estructura de Directorios

- **`apps/`**: Contiene las aplicaciones principales.
  - **`frontend/`**: Aplicación Next.js (antes `juniornet-app`).
  - **`backend/`**: Servidor de API (Node.js + Express).
- **`packages/`**: Librerías y lógica compartida.
  - **`db/`**: Definiciones de la base de datos (Prisma/Drizzle).
  - **`shared/`**: Tipos de TypeScript y utilidades comunes.
- **`infrastructure/`**: Configuración de DevOps y despliegue.
  - **`docker/`**: Archivos de Docker Compose y scripts de DB.
- **`docs/`**: Guías de desarrollo, diagramas y documentación técnica.

## Flujo de Trabajo Local

1. **Base de Datos**:
   Desde la raíz, ejecuta el script npm para levantar la DB:
   ```bash
   npm run db:up
   ```
2. **Dependencias**:
   Instala todo el proyecto desde la raíz:
   ```bash
   npm install
   ```
3. **Desarrollo**:
   Para levantar tanto el front como el back simultáneamente:
   ```bash
   npm run dev
   ```

## Recomendación de Ambiente
Para **Staging/Pre-producción**, es vital usar un entorno en la nube (como una instancia de AWS EC2 o un servicio gestionado como Supabase) para evitar errores relacionados con el entorno local.

---
*Este documento es dinámico y debe actualizarse a medida que la arquitectura evolucione.*
