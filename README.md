# Mi progreso deportivo

App personal para llevar el gimnasio: plan semanal (hasta 5 planes), rutinas con los pesos de la última vez, registro diario, cardio y progreso (gráficos, mapa muscular 3D y estadísticas).

```
App (móvil y PC, GitHub Pages)  ◄──►  Supabase (proyecto «Libros», tablas dep_*)
```

- `index.html`: toda la app.
- `body.txt`: el modelo 3D del cuerpo.
- `vendor/`: Supabase JS y Three.js (copias locales).
- `manifest.webmanifest`, `sw.js`, `icons/`: lo necesario para instalarla.

La clave de `index.html` es la **publishable** (pública por diseño). Los datos están protegidos por las reglas RLS de las tablas `dep_*`: cada usuario solo ve sus filas.
