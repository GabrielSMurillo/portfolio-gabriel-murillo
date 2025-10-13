# 📸 Guía de Imágenes del Portfolio

## ✅ Imágenes Implementadas

### 🖼️ Imágenes Disponibles en `/public/img/`

1. **profile_photo.webp** - Foto de perfil personal
   - Ubicación: `/img/profile_photo.webp`
   - Usado en: Componente Hero (página principal)
   - Tamaño recomendado: 512x512px
   - Formato: WebP (optimizado)

2. **logo.webp** - Logo personal/marca
   - Ubicación: `/img/logo.webp`
   - Usado en: Header (navegación)
   - Tamaño recomendado: 100x100px
   - Formato: WebP (optimizado)

3. **eye.webp** - Proyecto de Detección de Retinopatía Diabética
   - Ubicación: `/img/eye.webp`
   - Proyecto: Diabetic Retinopathy Detection
   - Categoría: ML/AI - Healthcare

4. **lungs.webp** - Proyecto de Clasificación Respiratoria
   - Ubicación: `/img/lungs.webp`
   - Proyecto: Respiratory Disease Classification
   - Categoría: ML/AI - Healthcare

5. **malaria.webp** - Proyecto de Forecasting de Malaria
   - Ubicación: `/img/malaria.webp`
   - Proyecto: Epidemiological Time Series Forecasting
   - Categoría: Data Analysis

## 🎨 Animaciones Implementadas Alrededor de la Foto de Perfil

### Hero Section - Foto de Perfil con Animaciones

#### 1. **Neural Network Glow Effect** 🌟
- Gradiente radial: azul → púrpura → cian
- Desenfoque XL (blur-xl)
- Opacidad animada: 50% → 80% → 50%
- Escala animada: 1 → 1.05 → 1
- Duración: 2 segundos
- Repetición infinita

#### 2. **Rotating Border Animation** 🔄
- Gradiente lineal rotatorio
- Colores: #60a5fa → #a78bfa → #22d3ee
- Rotación completa: 360°
- Duración: 8 segundos
- Repetición infinita

#### 3. **Brain Emoji (🧠)** - Flotante superior derecho
- Movimiento Y: [0, -10, 0]
- Rotación: [0, 5, 0]
- Duración: 4 segundos
- Repetición infinita
- Oculto en móviles

#### 4. **Chart Emoji (📊)** - Flotante inferior izquierdo
- Movimiento Y: [0, 10, 0]
- Rotación: [0, -5, 0]
- Duración: 3 segundos (delay 1s)
- Repetición infinita
- Oculto en móviles

#### 5. **Orbiting Data Points** 💫
- **Brain Icon** (top-right):
  - Fondo: azul-500/20
  - Movimiento Y: [0, -15, 0]
  - Duración: 3 segundos
  
- **TrendingUp Icon** (bottom-left):
  - Fondo: cian-500/20
  - Movimiento Y: [0, 15, 0]
  - Duración: 3 segundos (delay 0.5s)

## 🔧 Componentes Actualizados

### 1. Hero.tsx
```typescript
- ✅ Importa Next.js Image
- ✅ Grid layout de 2 columnas (texto | foto)
- ✅ Foto de perfil con todas las animaciones
- ✅ Responsive (oculta foto en móviles < lg)
```

### 2. Header.tsx
```typescript
- ✅ Logo agregado con Next.js Image
- ✅ Tamaño: 40x40px
- ✅ Priority loading para mejor performance
```

### 3. Projects.tsx
```typescript
- ✅ Importa Next.js Image
- ✅ Muestra imágenes reales de proyectos
- ✅ Fallback a iconos si no hay imagen
- ✅ Efecto hover con zoom (scale-110)
- ✅ Gradiente overlay en hover
```

### 4. projects.ts (Data)
```typescript
- ✅ Respiratory Classifier → /img/lungs.webp
- ✅ Diabetic Retinopathy → /img/eye.webp
- ✅ Malaria Forecasting → /img/malaria.webp
- ✅ MLOps Pipeline → /img/logo.webp (placeholder)
- ✅ SpaceX Landing → /img/logo.webp (placeholder)
```

## 📋 Favicon - Pendiente

Para completar la implementación del favicon, necesitas crear los siguientes archivos:

```bash
public/
  ├── favicon.ico          # 32x32 o 48x48
  ├── favicon-16x16.png    # 16x16
  ├── favicon-32x32.png    # 32x32
  ├── apple-touch-icon.png # 180x180
  └── og-image.jpg         # 1200x630 (Open Graph)
```

### Opción 1: Convertir logo.webp manualmente
Usa una herramienta online como:
- https://favicon.io/
- https://realfavicongenerator.net/

### Opción 2: Usar logo como favicon temporal
```bash
# PowerShell
Copy-Item "public\img\logo.webp" "public\favicon.ico"
```

## 🎯 Optimizaciones de Imágenes

### Next.js Image Component
Todas las imágenes usan el componente `next/image` que provee:

- ✅ **Lazy loading automático**
- ✅ **Optimización de tamaño**
- ✅ **Conversión automática a WebP**
- ✅ **Responsive images**
- ✅ **Priority loading para above-the-fold**
- ✅ **Blur placeholder**

### Configuración de Tamaños
```typescript
// Hero Profile Photo
sizes="(max-width: 1024px) 0vw, 320px"

// Project Images
sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
```

## 🚀 Próximos Pasos

1. ✅ **Completado**: Foto de perfil con animaciones
2. ✅ **Completado**: Logo en header
3. ✅ **Completado**: Imágenes de proyectos
4. ⏳ **Pendiente**: Crear archivos de favicon
5. ⏳ **Pendiente**: Crear og-image.jpg para redes sociales
6. ⏳ **Opcional**: Agregar imágenes específicas para proyectos MLOps y SpaceX

## 📊 Performance

### Formatos de Imagen
- **WebP**: Usado para todas las imágenes
- **Compresión**: ~30% más pequeño que PNG
- **Compatibilidad**: 95%+ de navegadores modernos

### Loading Strategy
- **Hero Photo**: `priority={true}` - Carga inmediata
- **Logo**: `priority={true}` - Carga inmediata
- **Projects**: Lazy loading automático

## 🎨 Diseño Responsive

### Breakpoints
- **Mobile** (< 768px): Sin foto de perfil, solo texto
- **Tablet** (768px - 1024px): Sin foto de perfil
- **Desktop** (> 1024px): Grid 2 columnas con foto animada

### Emojis Flotantes
- Visibles solo en desktop (lg:flex)
- Ocultos en mobile para mejor performance

---

**Última actualización**: 12 de octubre de 2025
**Autor**: Gabriel Murillo
