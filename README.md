# Simulador de Esfuerzo Normal

Aplicación web interactiva para calcular el esfuerzo normal (σ) en una sección circular, con visualización tipo semáforo para indicar niveles de seguridad.

## Descripción

Este simulador permite calcular el esfuerzo normal aplicado a una barra de sección circular, utilizando las fórmulas básicas de mecánica de materiales. Incluye una interfaz visual con:

- Sliders interactivos para ajustar fuerza y diámetro
- Indicador tipo semáforo (verde/amarillo/rojo)
- Gráfico dinámico de esfuerzo vs diámetro

## Fórmulas Utilizadas

### Área de la Sección Circular
```
A = π × D² / 4
```

### Esfuerzo Normal (Sigma)
```
σ = F / A
```

Donde:
- **F** = Fuerza aplicada (Newtons)
- **D** = Diámetro de la barra (mm)
- **A** = Área de la sección (mm²)
- **σ** = Esfuerzo normal (MPa)

## Sistema de Semáforo

| Color    | Condición         | Significado     |
|----------|-------------------|-----------------|
| Verde    | σ < 150 MPa       | Zona segura     |
| Amarillo | 150 ≤ σ < 200 MPa | Zona precaución |
| Rojo     | σ ≥ 200 MPa       | Zona crítica    |

## Archivos del Proyecto

```
├── index.html    # Estructura HTML
├── style.css     # Estilos y diseño
├── script.js     # Lógica y cálculos
├── README.md     # Este archivo
└── LICENSE.txt   # Licencia MIT
```

## Uso

1. Abre `index.html` en tu navegador
2. Ajusta la fuerza con el primer slider (1,000 - 50,000 N)
3. Ajusta el diámetro con el segundo slider (5 - 100 mm)
4. Haz clic en "Calcular Esfuerzo"
5. Observa el resultado y el color del semáforo

## Despliegue en GitHub Pages

1. Sube todos los archivos a un repositorio de GitHub
2. Ve a **Settings** > **Pages**
3. Selecciona la rama `main` y carpeta `/ (root)`
4. Tu sitio estará disponible en `https://tu-usuario.github.io/nombre-repo/`

## Tecnologías

- HTML5
- CSS3
- JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/) - Para el gráfico interactivo

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE.txt](LICENSE.txt) para más detalles.
