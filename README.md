# 04-calculator-app

Calculadora móvil.

## Stack

- React 19.1.0
- React Native 0.81.5
- Expo 54.0.35
- TypeScript 5.9.2
- Expo Router 6.0.24

## Arquitectura

- Lógica en `useCalculator`; la pantalla solo pinta.

### Estructura

| Ruta | Contenido |
|---|---|
| `app/` | Pantalla y layout |
| `components/` | CalculatorButton, ThemeText |
| `hooks/useCalculator.ts` | Lógica |
| `constants/ · styles/` | Colores y estilos |

## Puesta en marcha

```bash
pnpm install
pnpm start
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `pnpm start` | `expo start` |
| `pnpm run android` | `expo start --android` |
| `pnpm run ios` | `expo start --ios` |
| `pnpm run web` | `expo start --web` |
| `pnpm run lint` | `expo lint` |
