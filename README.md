# Yanki Manager

PWA instalable para iPhone enfocada en beatmakers, productores y compositores. Incluye gestión de ventas, ingresos recibidos, gastos, clientes, calendario, estadísticas y exportación de datos.

## Stack

- React + TypeScript + Vite
- Dexie + IndexedDB (persistencia local)
- Recharts (gráficos)
- date-fns (fechas)
- vite-plugin-pwa (manifest, service worker y caché offline)

## Requisitos

- Node.js 20.19+ o 22.12+
- npm
- Cuenta GitHub para publicar el repositorio

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir la URL local que muestra Vite.

## Compilar

```bash
npm run build
npm run preview
```

La compilación queda en `dist/`.

## Publicar en GitHub Pages

1. Crea un repositorio público llamado `yanki-manager` en GitHub.
2. Sube todos los archivos de este proyecto a la rama `main`.
3. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente.
4. El workflow `.github/workflows/deploy.yml` compilará y publicará la PWA al hacer push a `main`.
5. Espera a que termine el workflow y abre la URL de GitHub Pages.

El `base: './'` de Vite permite desplegar bajo la ruta del repositorio.

## Instalar en iPhone

1. Abre la URL publicada en Safari.
2. Pulsa **Compartir**.
3. Selecciona **Agregar a pantalla de inicio**.
4. Confirma el nombre Yanki Manager.

La instalación PWA requiere HTTPS (GitHub Pages lo proporciona).

## Datos y privacidad

Los datos se guardan en IndexedDB dentro del navegador/dispositivo. No se envían a un servidor. Borrar los datos del sitio o del navegador puede eliminarlos; usa **Más → Configuración → Crear respaldo** periódicamente. El respaldo JSON incluye ventas, gastos, clientes, eventos y preferencias. La exportación CSV está pensada para abrirse con Excel.

**Importante:** el almacenamiento local no sincroniza automáticamente entre iPhone y ordenador. La sincronización multi-dispositivo y autenticación en la nube son una siguiente fase (por ejemplo, Supabase).

## Reglas financieras implementadas

- Solo `received` se suma a ingresos.
- Una venta pendiente aporta $0 a ingresos.
- Una venta parcialmente pagada aporta únicamente el monto recibido.
- Los resúmenes diario, semanal y mensual filtran por fecha del movimiento y rango seleccionado.
- Los gastos se contabilizan según su propia fecha.

## Estructura

```text
src/
  App.tsx       Pantallas, formularios y cálculos
  db.ts         Esquema IndexedDB y modelos
  main.tsx      Entrada y registro PWA
  style.css     Diseño responsive y temas
public/
  icons/        Iconos PWA
.github/workflows/deploy.yml  Despliegue automático
```

## Próximas mejoras recomendadas

- Sincronización cifrada en la nube y autenticación.
- Restaurar respaldo JSON desde la aplicación.
- Relación formal venta-cliente mediante ID y ficha con historial.
- Recordatorios push y notificaciones de pagos/entregas.
- Tests automatizados de cálculos por zona horaria y límites de mes.
