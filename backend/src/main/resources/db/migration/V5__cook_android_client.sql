-- Cook: el cliente de producto es Android Compose (Vite queda como arnés).

UPDATE projects SET
    tagline = 'Motor de cocina: recetas ejecutables, timers en paralelo y app Android Compose.',
    summary = 'Hermano de JNOB FIT. El alimento es el vocabulario; la receta se ejecuta (pasos, timers simultáneos, porciones). El cliente de producto es Android Compose (Inicio, Cocina, Diario, Perfil). El marketplace instala recetas y los alimentos se quedan en tu biblioteca. Identidad y diario viven en JnobAccount.',
    description = 'Producto en desarrollo: API Spring Boot 4.1 / Java 21 (schema cook) y app Android nativa (Kotlin, Jetpack Compose). Alimentos con facetas, recetas como grafo, sesión guiada con readySteps y timers de fuego, packs YAML e ingesta enviada a Account como snapshot. Vite es arnés de API, no el cliente. No llama a Fit.',
    case_problem = 'Las apps de recetas son catálogos estáticos: no ejecutan el plato, no escalan porciones con timers en paralelo y mezclan login con el dominio. Meter cocina dentro de Fit rompería las fronteras del motor de entrenamiento.',
    case_solution = 'Separé el motor: alimentos reusables, receta como grafo de pasos, sesión con timers de cocción que pueden correr a la vez y packs que copian alimentos a la despensa. Login, cuerpo y diario van a JnobAccount (JWT, X-Jnob-Product: COOK). Cook solo cocina. La app Android (piel violeta propia) recorre el flujo: entrar, recetario, cocinar, anotar macros.',
    case_architecture = 'API en puerto 8083, schema PostgreSQL cook en la misma instancia JNOB. Resource server JWT (clave pública de Account, emisor AppFit). user_id del claim, sin FK a account.users ni JOIN SQL a Fit. Caffeine para entitlements; Redis solo rate-limit (prefijo jnobcook:). Cliente de producto: Android Compose (sabores emulator/dev/local/prod, JWT en EncryptedSharedPreferences). Vite en 5173 es arnés. Tests de unidad e integración con Testcontainers. Siguiente: Google OAuth en la app y edición de receta/alimento.'
WHERE slug = 'jnob-cook';

DELETE FROM project_tech WHERE project_id = (SELECT id FROM projects WHERE slug = 'jnob-cook');
INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('Java 21', 0),
    ('Spring Boot 4.1', 1),
    ('PostgreSQL', 2),
    ('JWT resource server', 3),
    ('Redis', 4),
    ('Caffeine', 5),
    ('Flyway', 6),
    ('Kotlin / Compose', 7),
    ('React / Vite', 8),
    ('TypeScript', 9),
    ('Docker', 10),
    ('Testcontainers', 11)
) AS t(tech, pos)
WHERE projects.slug = 'jnob-cook';

DELETE FROM project_metric WHERE project_id = (SELECT id FROM projects WHERE slug = 'jnob-cook');
INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Dominio', 'Schema cook aislado', 0),
    ('Identidad', 'Solo JnobAccount', 1),
    ('Ejecución', 'Grafo + timers paralelos', 2),
    ('Cliente', 'Android Compose', 3)
) AS m(label, value, pos)
WHERE projects.slug = 'jnob-cook';

DELETE FROM project_case_highlight WHERE project_id = (SELECT id FROM projects WHERE slug = 'jnob-cook');
INSERT INTO project_case_highlight (project_id, highlight, position)
SELECT id, h.highlight, h.pos FROM projects, (VALUES
    ('Cero HTTP a Fit: el cliente habla con Account (login, diario) y con Cook (alimentos, recetas, sesión, packs).', 0),
    ('Receta como grafo: readySteps permite timers de fuego en paralelo; picar o aliñar no llevan contador. Las porciones escalan y las especias no.', 1),
    ('Packs YAML: instalar copia alimentos a la biblioteca; el catálogo oficial no se duplica. Reinstalar es idempotente.', 2),
    ('Snapshot de macros hacia Account con source_id texto (UUID de Cook), sin FK entre schemas.', 3),
    ('App Android Compose con la misma arquitectura de información que Fit (Inicio, Cocina, Diario, Perfil), piel violeta y JWT cifrado.', 4)
) AS h(highlight, pos)
WHERE projects.slug = 'jnob-cook';

UPDATE projects SET
    summary = 'Cuenta compartida del ecosistema JNOB: login, JWT, Google, perfil, medidas, diario de ingesta y suscripción por producto. No guarda rutinas ni recetas. Cook (API + Android) ya la consume; Fit cambia de puerta cuando el corte esté comprobado.',
    description = 'API Spring Boot 4.1 / Java 21, schema account en el mismo PostgreSQL. Módulos auth, body, nutrition y billing, más admin (overview, grants, auditoría). Entitlements opacos (limits_json) por FIT, COOK y BODY. Dual door: Fit sigue con public.users hasta un corte explícito.'
WHERE slug = 'jnob-account';

UPDATE project_metric SET value = 'API lista; Cook ya la usa'
WHERE position = 3 AND project_id = (SELECT id FROM projects WHERE slug = 'jnob-account');
