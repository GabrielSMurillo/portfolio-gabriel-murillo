# 🔍 Debug - Imágenes del Portfolio

## ✅ Cambios Aplicados

### 1. **Foto de Perfil** (`profile_photo.webp`)
**Ubicación**: `/public/img/profile_photo.webp`

**Configuración aplicada**:
```typescript
<Image
  src="/img/profile_photo.webp"
  alt="Gabriel Murillo - Biomedical Engineer & ML Engineer"
  fill
  sizes="(max-width: 1024px) 0vw, 320px"
  className="object-cover"
  priority
  quality={95}
  unoptimized  // Fuerza carga directa sin optimización
/>
```

**Ubicación en la página**: 
- Sección Hero
- Lado derecho (solo visible en desktop > 1024px)
- Con animaciones de borde rotatorio y glow effect

### 2. **Logo** (`logo.webp`)
**Ubicación**: `/public/img/logo.webp`

**Configuración aplicada**:
```typescript
<Image
  src="/img/logo.webp"
  alt="Gabriel Murillo Logo"
  fill
  sizes="40px"
  className="object-contain"
  priority
  quality={100}
  unoptimized  // Fuerza carga directa sin optimización
/>
```

**Ubicación en la página**: 
- Header (navegación superior)
- Esquina superior izquierda
- Al lado del texto "Gabriel Murillo"

### 3. **Favicon** (`favicon.ico`)
**Ubicación**: `/public/favicon.ico`

**Configurado en**: `src/app/layout.tsx`
```typescript
icons: {
  icon: [
    { url: '/favicon.ico' },
    { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
  ],
}
```

---

## 🔧 Acciones Realizadas

1. ✅ **Limpieza de caché**: Eliminado `.next/` folder
2. ✅ **Agregado `unoptimized`**: Fuerza carga directa de imágenes
3. ✅ **Uso de `fill`**: Mejor compatibilidad que width/height fijos
4. ✅ **Priority loading**: Las imágenes críticas cargan primero
5. ✅ **Sizes attribute**: Optimiza el tamaño de descarga

---

## 🧪 Cómo Verificar

### Paso 1: Limpiar Caché del Navegador
```
Chrome/Edge: Ctrl + Shift + Delete > Eliminar caché
Firefox: Ctrl + Shift + Delete > Caché
O simplemente: Ctrl + Shift + R (hard refresh)
```

### Paso 2: Verificar en DevTools
1. Abre DevTools (F12)
2. Ve a la pestaña **Network**
3. Refresca la página (F5)
4. Busca estos archivos:
   - ✅ `logo.webp` - Status 200
   - ✅ `profile_photo.webp` - Status 200
   - ✅ `favicon.ico` - Status 200

### Paso 3: Verificar en Consola
Si hay errores, aparecerán en la pestaña **Console** con detalles.

### Paso 4: Verificar Tamaño de Pantalla
La foto de perfil SOLO se muestra en desktop:
- ✅ Desktop (> 1024px): Foto visible
- ❌ Tablet/Mobile (< 1024px): Solo texto

**Cómo verificar**: 
- Presiona F12 > Toggle device toolbar (Ctrl+Shift+M)
- Selecciona "Desktop" o ancho > 1024px

---

## 🚨 Troubleshooting

### Problema: "No veo el logo en el header"

**Posibles causas**:
1. El archivo no existe en `/public/img/logo.webp`
2. El navegador tiene caché antiguo
3. El logo es muy claro/oscuro y no se distingue

**Solución**:
```powershell
# Verificar que el archivo existe
Test-Path "public\img\logo.webp"
# Debería devolver: True

# Ver tamaño del archivo
Get-ChildItem "public\img\logo.webp" | Select-Object Name, Length
# Debería mostrar el tamaño del archivo
```

### Problema: "No veo la foto de perfil"

**Posibles causas**:
1. Estás en mobile/tablet (< 1024px)
2. El archivo no existe en `/public/img/profile_photo.webp`
3. Next.js no ha compilado los cambios

**Solución**:
```powershell
# 1. Verificar archivo
Test-Path "public\img\profile_photo.webp"

# 2. Limpiar caché Next.js
Remove-Item -Recurse -Force .next

# 3. Reiniciar servidor
npm run dev

# 4. Verificar en pantalla grande
# Abre el navegador en pantalla completa (>1024px ancho)
```

### Problema: "Las imágenes cargan pero no se ven"

**Posibles causas**:
1. Problema de contraste (imagen muy oscura/clara)
2. Z-index incorrecto
3. Overflow hidden cortando la imagen

**Solución**:
- Abre DevTools > Elements
- Inspecciona el elemento `<img>`
- Verifica que tenga:
  - `opacity: 1`
  - `display: block` o `inline`
  - `visibility: visible`

---

## 📊 Estructura Actual

```
public/
├── favicon.ico              ✅ Agregado
├── img/
│   ├── logo.webp           ✅ Existe (45.6 KB)
│   ├── profile_photo.webp  ✅ Existe (76.5 KB)
│   ├── eye.webp            ✅ Proyecto
│   ├── lungs.webp          ✅ Proyecto
│   └── malaria.webp        ✅ Proyecto
└── (otros archivos)
```

---

## 🎯 Testing Checklist

Marca cada item cuando lo verifiques:

- [ ] **Logo en Header**: Visible en esquina superior izquierda
- [ ] **Texto "Gabriel Murillo"**: Al lado del logo con gradiente
- [ ] **Logo hover effect**: Se agranda ligeramente al pasar el mouse
- [ ] **Foto de perfil**: Visible en desktop (lado derecho del Hero)
- [ ] **Borde animado**: Rotación de 360° alrededor de la foto
- [ ] **Glow effect**: Resplandor pulsante detrás de la foto
- [ ] **Emojis flotantes**: 🧠 arriba-derecha, 📊 abajo-izquierda
- [ ] **Favicon**: Icono visible en la pestaña del navegador

---

## 🔍 Comandos Útiles de Debug

```powershell
# Ver todas las imágenes y sus tamaños
Get-ChildItem "public\img" | Select-Object Name, Length

# Verificar que favicon existe
Test-Path "public\favicon.ico"

# Limpiar todo y empezar de cero
Remove-Item -Recurse -Force .next
Remove-Item -Recurse -Force node_modules\.cache
npm run dev

# Ver logs del servidor Next.js
# (Ya está corriendo con npm run dev)
```

---

## 📸 Configuración de Imágenes

### Profile Photo
- **Tamaño recomendado**: 800x800px o más
- **Formato**: WebP
- **Peso**: < 100KB recomendado
- **Actual**: 76.5 KB ✅

### Logo
- **Tamaño recomendado**: 200x200px o más
- **Formato**: WebP con transparencia
- **Peso**: < 50KB recomendado
- **Actual**: 45.6 KB ✅

### Favicon
- **Tamaño**: 32x32px o 48x48px
- **Formato**: .ico
- **Actual**: Copiado de logo.webp ✅

---

## ✅ Estado Final

```
✅ Caché limpiado (.next eliminado)
✅ Servidor reiniciado
✅ unoptimized agregado a ambas imágenes
✅ priority loading activado
✅ fill + sizes para mejor compatibilidad
```

**Siguiente paso**: 
1. Abre `http://localhost:3000`
2. Presiona `Ctrl + Shift + R` para hard refresh
3. Verifica que el logo y la foto estén visibles
4. Si no: Revisa DevTools > Network > busca las imágenes

---

**Última actualización**: 12 de octubre de 2025
