# 📝 Guía: Cómo Actualizar Tu Nota Diaria en el Blog

Esta guía te enseña paso a paso cómo escribir y publicar una nueva nota en tu blog
**todos los días** de forma simple y rápida.

---

## 🎯 El Flujo Simple

```
Escribir nota → Copiar formato → Pegar en reviews.html → Git push → Listo
```

No necesitás nada técnico. Solo un editor de texto y 5 minutos.

---

## 📋 Paso a Paso

### 1. Abrí el archivo `reviews.html`

Entrá a la carpeta de tu blog:

```bash
cd blog-el-tigre
code reviews.html   # o el editor que prefieras
```

### 2. Buscá el lugar donde va tu nueva nota

Al final de la lista de `<article>` (antes del cierre `</div>` de `reviews-list`),
insertá tu nueva nota con este formato exacto:

```html
<!-- NOTA NUEVA — COPIÁ DESDE ACÁ -->
<article class="review-full glass-card reveal-item" data-category="resena">
    <div class="rf-header">
        <div class="rf-meta">
            <span class="rf-date">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                [DÍA] [MES], 2026
            </span>
            <span class="rf-tag">[ETIQUETA]</span>
        </div>
        <h2 class="rf-title">[TU TÍTULO]</h2>
    </div>
    <div class="rf-body">
        <p>[Tu contenido en párrafos separados — escribí lo que quieras]</p>
        <p>[Segundo párrafo]</p>
        <p>[Tercer párrafo si necesitás]</p>
    </div>
    <div class="rf-footer">
        <div class="review-author">
            <div class="author-avatar">🐯</div>
            <span>Pavel "El Tigre" Gómez Torres</span>
        </div>
        <span class="rf-location">📍 Morelos, México</span>
    </div>
</article>
<!-- HASTA ACÁ — COPIÁ HASTA ACÁ -->
```

### 3. Reemplazá los campos entre corchetes

| Campo | Qué poner | Ejemplo |
|-------|-----------|---------|
| `[DÍA]` | Número del día | 8, 9, 15, 28 |
| `[MES]` | Mes en inglés | July, August, September |
| `[ETIQUETA]` | Categoría de la nota (ver abajo) | 📝 Nota, 💡 Idea, 🔥 Estoico |
| `[TU TÍTULO]` | Título de tu nota | Lo que pienses hoy |
| `[Tu contenido...]` | Tu texto real | Tu reflexión, idea, nota |

### 4. Elegí la etiqueta correcta

| Etiqueta | Cuándo usarla |
|----------|--------------|
| `📝 Nota` | Nota personal del día, pensamiento casual |
| `💡 Idea` | Una idea que tuviste, concepto interesante |
| `🔥 Estoico` | Reflexión profunda sobre disciplina, resiliencia, fuerza interior |
| `⚡ Herramienta` | Una herramienta, app o recurso que conociste |
| `🌙 Reflexión` | Pensamiento filosófico, reflexión de vida |
| `🍽️ Cocina` | Nota sobre gastronomía, cocina, recetas |
| `💻 Tech` | Nota sobre tecnología o programación |

### 5. Guardá y subí

```bash
cd blog-el-tigre
git add reviews.html
git commit -m "Nota del día: [título corto]"
git push
```

**Netlify se actualiza solo en ~1 minuto.**

---

## ✍️ Tips Para Escribir Bien Tus Notas

### Hacelo parte de tu rutina
- Escribí tu nota **a la misma hora todos los días** (recomendado: mañana o noche)
- No te preocupes por la calidad al principio. **Publicá primero, editá después.**
- 3-5 párrafos cortos es el largo perfecto.

### De qué escribir
- Qué aprendiste hoy
- Un problema que resoliste
- Una idea que se te ocurrió
- Un pensamiento sobre algo que leíste o viste
- Una reflexión personal

### Qué NO escribir
- Cosas que no querrías que tu familia lea (esto es público)
- Información sensible o privada
- Quejas sin reflexión (escribí la frustración Y qué hiciste con ella)

### El poder de la consistencia
- 1 nota por día = 365 notas al año
- En 1 año tendrás un archivo de tu vida mental
- En 5 años tendrás un libro de tu vida

---

## 📁 Estructura del Archivo reviews.html

```
reviews.html tiene esta estructura:

<!DOCTYPE html>
...
<body>
  <nav>...</nav>
  ...hero...
  
  <!-- FILTROS (no tocar) -->
  <section class="filters-section">...</section>
  
  <!-- TUS NOTAS (AGREGÁ NOTAS AQUÍ) -->
  <section class="reviews-list-section">
      <div class="reviews-list">
      
          <!-- NOTA 1 -->
          <article class="review-full ...">
              ...
          </article>
          
          <!-- NOTA 2 -->
          <article class="review-full ...">
              ...
          </article>
          
          <!-- NOTA 3 — la más nueva generalmente va PRIMERO -->
          <article class="review-full ...">
              ...
          </article>
          
          <!-- etc... -->
          
      </div> <!-- CIERRE DE reviews-list -->
  </section>
  
  ...footer...
</body>
</html>
```

### ¿Orden cronológico?
- **La nota más nueva va PRIMERO** (arriba de todo)
- Así cuando alguien entra, ve lo más reciente
- Las notas más viejas quedan abajo

---

## 🔧 Atajos en VS Code

Si usás VS Code:

1. Abrí `reviews.html`
2. Buscá `</div>` que cierra `reviews-list` (línea con `</div>` justo antes del CTA section)
3. Insertá tu nueva nota **antes** de ese cierre
4. `Ctrl+S` para guardar
5. Terminal: `git add . && git commit -m "Nota: título" && git push`

---

## 🌙 Ejemplo de Nota Perfecta

```html
<article class="review-full glass-card reveal-item" data-category="reflexion">
    <div class="rf-header">
        <div class="rf-meta">
            <span class="rf-date">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                9 Julio, 2026
            </span>
            <span class="rf-tag">🌙 Reflexión</span>
        </div>
        <h2 class="rf-title">El poder de empezar antes de estar listo</h2>
    </div>
    <div class="rf-body">
        <p>
            Siempre esperé a tener todo perfecto para empezar. El momento ideal,
            las condiciones perfectas, la motivación correcta. Pero hoy me di cuenta
            de algo: el momento perfecto no existe. Existe el momento de actuar.
        </p>
        <p>
            Empecé este blog sin tener todas las respuestas. Sin saber exactamente
            qué iba a escribir. Solo con la certeza de que quería empezar.
            Y sabés qué? Ya estoy aquí. Ya empecé. Y eso es más de lo que
            hubiera hecho esperando.
        </p>
    </div>
    <div class="rf-footer">
        <div class="review-author">
            <div class="author-avatar">🐯</div>
            <span>Pavel "El Tigre" Gómez Torres</span>
        </div>
        <span class="rf-location">📍 Morelos, México</span>
    </div>
</article>
```

---

## ⚡ Resumen Express

```
1. git clone tu repo (si es nuevo día en otra máquina)
2. code reviews.html
3. Buscá la línea que dice </div> antes de <section class="cta-section
4. INSERTÁ tu nueva nota ANTES de ese </div>
5. Cambiá fecha, título, categoría, contenido
6. git add . && git commit -m "Nota del 9 de Julio" && git push
7. Esperá 1 minuto → netlify.app se actualizó solito
```

---

## 📱 También Podés Hacerlo Desde GitHub Directo

Si no tenés Git en tu máquina:

1. Andá a https://github.com/elcyberchefpro/tigreblog
2. Click en `reviews.html`
3. Click en el lápiz ✏️ (editar)
4. Hacé los cambios en el navegador
5. Abajo: "Commit changes" con un mensaje
6. Listo — Netlify se actualiza solito

---

## 🎖️ Tu Compromiso

> **Cada día una nota. Cada nota un pensamiento. Cada pensamiento una pieza de tu historia.**

Hoy es el día 1. Mañana es el día 2. En 30 días tendrás 30 notas.
En 365 días tendrás un archivo de tu vida que nadie más tiene.

**El único día que no podés escribir es hoy — porque hoy es el día que tenés para escribir.**

---

*Guía creada para Pavel "El Tigre" Gómez Torres*
*Morelos, México — Julio 2026*
