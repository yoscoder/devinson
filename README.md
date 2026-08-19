# Gastos

Registro minimalista de gastos diarios, semanales y mensuales. Todo se guarda en el navegador
(`localStorage`): no hay backend ni base de datos.

## Funciones

- Alta, edición y eliminación de gastos (fecha, monto, categoría, nota)
- Vistas diaria, semanal y mensual con navegación entre períodos
- Totales, cantidad de registros, promedio y gráfico de barras
- Exportar a JSON/CSV e importar desde JSON para respaldo

## Uso

```bash
npm install
npm run dev      # desarrollo
npm run build    # build estático en dist/
npm run preview  # servir el build
npm run lint
```

El resultado de `npm run build` es un sitio estático: se puede desplegar en Vercel, Netlify,
GitHub Pages o cualquier hosting de archivos.
