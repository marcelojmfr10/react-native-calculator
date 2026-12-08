# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.

<!-- docs:arquitectura -->

# AGENTS.md — 04-calculator-app

Calculadora móvil.

## Stack

- React 19.1.0
- React Native 0.81.5
- Expo 54.0.35
- TypeScript 5.9.2
- Expo Router 6.0.24

## Comandos

Gestor de paquetes: `pnpm`.

| Comando | Ejecuta |
|---|---|
| `pnpm start` | `expo start` |
| `pnpm run android` | `expo start --android` |
| `pnpm run ios` | `expo start --ios` |
| `pnpm run web` | `expo start --web` |
| `pnpm run lint` | `expo lint` |

## Estructura

| Ruta | Contenido |
|---|---|
| `app/` | Pantalla y layout |
| `components/` | CalculatorButton, ThemeText |
| `hooks/useCalculator.ts` | Lógica |
| `constants/ · styles/` | Colores y estilos |

## Arquitectura

- Lógica en `useCalculator`; la pantalla solo pinta.

## Convenciones

- Expo Router: rutas por archivos en `app/`, layouts en `_layout.tsx`.
- TypeScript; componentes funcionales.

Más detalle en [README.md](./README.md).
