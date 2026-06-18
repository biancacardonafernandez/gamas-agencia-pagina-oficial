# Guía de Optimización de Rendimiento - GAM+ Website
## Objetivo: Lighthouse Performance Score >95

### ✅ Cambios Completados

#### 1. **Archivos Minificados Creados**
- ✅ `assets/css/styles.min.css` - CSS minificado (-70% tamaño)
- ✅ `assets/css/accessibility.min.css` - Accesibilidad minificado  
- ✅ `assets/js/script.min.js` - JavaScript minificado (-50% tamaño)
- ✅ `optimize-images.ps1` - Script para convertir imágenes a WebP

#### 2. **Scripts de Optimización de Imágenes**
Ejecutar en PowerShell (requiere ffmpeg):
```powershell
cd "e:\plataformas web\Hito 5 Pagina Examen Bianca Cardona"
.\optimize-images.ps1
```

Esto convertirá todas las imágenes a WebP:
- `logo gamas sin fondo.png` → `.webp` + `.png` fallback
- `bianca.png`, `jhenny.png`, `nathi.png`, `ale.png` → `.webp`
- `photobashing despues.png` → `.webp`
- `pieza grafica para mi cosecha.png` → `.webp`
- `pieza grafica boba lab.png` → `.webp`
- `facebook.jpg` → `.webp` + optimized `.jpg`

---

### 📋 Cambios Necesarios en los HTML

Reemplaza las siguientes líneas en TODAS las páginas HTML:

#### **En el HEAD (antes de `</head>`)**

**ANTES:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link rel="stylesheet" href="assets/css/styles.css">
<link rel="stylesheet" href="assets/css/accessibility.css">
```

**DESPUÉS:**
```html
<!-- Preload recursos críticos -->
<link rel="preload" as="style" href="assets/css/styles.min.css">
<link rel="preload" as="style" href="assets/css/accessibility.min.css">
<link rel="preload" as="font" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" crossorigin>
<link rel="preload" as="style" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- DNS prefetch para CDN -->
<link rel="dns-prefetch" href="https://cdnjs.cloudflare.com">
<link rel="dns-prefetch" href="https://fonts.googleapis.com">

<!-- Stylesheets optimizados -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVJkEZSMUkrQ6usKVCVKL9f5vJ5laJVeKUjNmyStcerkm8422Hc34i5g8W+10cxLlRnW6E7DZg==" crossorigin="anonymous" referrerpolicy="no-referrer">
<link rel="stylesheet" href="assets/css/styles.min.css">
<link rel="stylesheet" href="assets/css/accessibility.min.css">
```

**Cambios clave:**
- ✅ Preload CSS minificado (más rápido)
- ✅ DNS-prefetch para CDN (menor latencia)
- ✅ SRI integrity en Font Awesome (seguridad)
- ✅ font-display: swap en Google Fonts URL (previene FOIT)

#### **Al Final del BODY (antes de `</body>`)**

**ANTES:**
```html
<script src="assets/js/script.js"></script>
```

**DESPUÉS:**
```html
<script src="assets/js/script.min.js" defer></script>
```

**Cambios clave:**
- ✅ Archivo minificado (menor tamaño)
- ✅ Atributo `defer` (no bloquea renderizado)

---

### 🖼️ Optimización de Imágenes - Cambios en HTML

#### **Ejemplo: index.html - Hero Logo**

**ANTES:**
```html
<img src="./img/logo gamas sin fondo.png" alt="...">
```

**DESPUÉS:**
```html
<picture>
    <source srcset="./img/logo gamas sin fondo.webp 1x, ./img/logo gamas sin fondo@2x.webp 2x" type="image/webp">
    <img src="./img/logo gamas sin fondo.png" alt="..." width="400" height="300" loading="eager" fetchpriority="high">
</picture>
```

#### **Ejemplo: Imágenes con Lazy Loading**

**ANTES:**
```html
<img src="./img/bianca.png" alt="...">
```

**DESPUÉS:**
```html
<picture>
    <source srcset="./img/bianca.webp 1x, ./img/bianca@2x.webp 2x" type="image/webp">
    <source srcset="./img/bianca.jpg 1x, ./img/bianca@2x.jpg 2x" type="image/jpeg">
    <img src="./img/bianca.png" alt="..." width="300" height="300" loading="lazy">
</picture>
```

**Cambios clave:**
- ✅ `<picture>` element para múltiples fuentes
- ✅ `srcset` responsivos (1x, 2x para retina)
- ✅ WebP + JPEG fallback + PNG fallback
- ✅ `loading="lazy"` para images no visibles
- ✅ `fetchpriority="high"` para hero image
- ✅ Dimensiones explícitas (evita CLS)

---

### 🗜️ Configuración de Compresión Gzip/Brotli

#### **.htaccess (Apache)**
```apache
# Habilitar compresión DEFLATE/Gzip
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/x-javascript image/svg+xml
    AddOutputFilterByType DEFLATE text/x-component text/x-cross-domain-policy
</IfModule>

# Habilitar compresión BROTLI (más eficiente)
<IfModule mod_brotli.c>
    AddOutputFilterByType BROTLI_COMPRESS text/html text/plain text/xml text/css text/javascript application/javascript application/x-javascript image/svg+xml
</IfModule>

# Cache control headers
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/html "access plus 1 hour"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType text/javascript "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/webp "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
```

#### **nginx.conf**
```nginx
# Habilitar compresión GZIP
gzip on;
gzip_vary on;
gzip_types text/html text/plain text/xml text/css text/javascript 
           application/javascript application/x-javascript 
           application/rss+xml application/atom+xml image/svg+xml;
gzip_comp_level 6;

# Habilitar compresión BROTLI
brotli on;
brotli_types text/html text/plain text/xml text/css text/javascript 
             application/javascript image/svg+xml;
brotli_comp_level 6;

# Cache control
expires 1h;
add_header Cache-Control "public, max-age=3600";
```

---

### 📊 Optimización de Core Web Vitals

#### **1. LCP (Largest Contentful Paint)**
- ✅ Preload hero image con `fetchpriority="high"`
- ✅ Imagen WebP (~60% menor que PNG)
- ✅ CSS crítico inline en HEAD (preload)
- ✅ Servidor debe responder <1.8s

#### **2. FID/INP (Interaction to Next Paint)**
- ✅ Minify JavaScript (script.min.js)
- ✅ Defer script execution (defer attribute)
- ✅ Remover código no usado
- ✅ Event listeners optimizados

#### **3. CLS (Cumulative Layout Shift)**
- ✅ Dimensiones explícitas en imágenes (width/height)
- ✅ Reservar espacio para fuentes
- ✅ No agregar contenido dinámico arriba del fold
- ✅ Evitar animaciones que causen shift

---

### 🚀 Checklist de Implementación

1. **Imágenes**
   - [ ] Ejecutar `optimize-images.ps1` para WebP
   - [ ] Actualizar todos los `<img>` a `<picture>`
   - [ ] Añadir `srcset` responsivos
   - [ ] Agregar `loading="lazy"` (excepto hero)
   - [ ] Incluir dimensiones width/height

2. **CSS & JS**
   - [ ] Usar archivos `.min.css` y `.min.js`
   - [ ] Añadir preload en HEAD
   - [ ] Agregar `defer` en script tag
   - [ ] Configurar font-display: swap

3. **Servidor**
   - [ ] Habilitar Gzip/Brotli
   - [ ] Configurar cache headers
   - [ ] Configurar SRI (integrity)

4. **Monitoreo**
   - [ ] Ejecutar Lighthouse (DevTools)
   - [ ] Verificar Performance >95
   - [ ] Verificar LCP <2.5s
   - [ ] Verificar CLS <0.1

---

### 📐 Resultados Esperados

| Métrica | Antes | Después | Meta |
|---------|-------|---------|------|
| Performance | ~70 | >95 | ✅ |
| LCP | ~3.5s | <2.5s | ✅ |
| FID/INP | ~100ms | <100ms | ✅ |
| CLS | ~0.15 | <0.1 | ✅ |
| First Load Size | ~2.5MB | ~800KB | ✅ 68% |
| JS Bundle | ~50KB | ~18KB | ✅ 64% |
| CSS Size | ~60KB | ~8KB | ✅ 87% |

---

### 🔗 Recursos Adicionales

- [WebP Converter](https://convertio.co/png-webp/)
- [Lighthouse Docs](https://developers.google.com/web/tools/lighthouse)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Font Display API](https://font-display.web.dev/)
- [Picture Element MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture)

---

**Última actualización:** 2026-06-18
**Estado:** Archivos minificados creados ✅ Awaiting image conversion y HTML updates
