-- Añade Muthabara (estudio de tatuajes) y ordena proyectos destacados

-- Reordenar existentes
UPDATE projects SET sort_order = 3 WHERE slug = 'jnobfit-admin';
UPDATE projects SET sort_order = 4 WHERE slug = 'portfolio';
UPDATE projects SET featured = TRUE WHERE slug = 'jnob-fit';

INSERT INTO projects (
    slug, title, tagline, summary, description, role, status, featured, sort_order, published,
    project_year, repo_url, demo_url, cover_image,
    case_problem, case_solution, case_architecture
)
VALUES (
    'muthabara',
    'Muthabara',
    'Web y API para un estudio de tatuajes: galería, diseños propios y reservas.',
    'Sitio público para el estudio Muthabara con galería por estilos (realismo, blackwork, geometría), colección de diseños propios, dibujos y canal de contacto / consulta de tatuaje. Backend Spring Boot con sistema de reservas y seguridad por roles.',
    'Proyecto freelance full-stack: frontend web orientado a marca artística y backend Java/Spring Boot con API REST, reservas con confirmaciones automáticas, Spring Security por roles, persistencia relacional y despliegue con Docker.',
    'Desarrollador Full Stack (freelance)',
    'LIVE',
    TRUE,
    2,
    TRUE,
    2025,
    NULL,
    'https://muthabara.cloud/Muthabara',
    NULL,
    'Un estudio de tatuajes necesitaba presencia online seria: mostrar su trabajo por categorías, ofrecer diseños propios y dibujos, y facilitar el contacto o la consulta de un tatuaje, sin depender solo de redes sociales.',
    'Construí una web de marca con hero, galería por estilos (realismo, blackwork, geometría), secciones de diseños propios y colección de dibujos, más flujos de contacto y consulta. En el backend implementé una API REST con Spring Boot, sistema de reservas con confirmaciones automáticas, seguridad basada en roles y despliegue con Docker.',
    'Frontend web (landing + galería + contacto) consumiendo una API REST Spring Boot. Persistencia en base de datos relacional, autenticación/autorización con Spring Security por roles, y contenedorización con Docker para el despliegue en la nube (muthabara.cloud).'
);

INSERT INTO project_tech (project_id, tech, position)
SELECT id, t.tech, t.pos FROM projects, (VALUES
    ('Java', 0),
    ('Spring Boot', 1),
    ('Spring Security', 2),
    ('REST API', 3),
    ('Base de datos relacional', 4),
    ('Docker', 5),
    ('Frontend web', 6)
) AS t(tech, pos)
WHERE projects.slug = 'muthabara';

INSERT INTO project_metric (project_id, label, value, position)
SELECT id, m.label, m.value, m.pos FROM projects, (VALUES
    ('Tipo', 'Freelance cliente real', 0),
    ('Estado', 'En producción', 1),
    ('Dominio', 'Estudio de tatuajes', 2)
) AS m(label, value, pos)
WHERE projects.slug = 'muthabara';

INSERT INTO project_case_highlight (project_id, highlight, position)
SELECT id, h.highlight, h.pos FROM projects, (VALUES
    ('Web de marca con galería por estilos: realismo, blackwork y geometría.', 0),
    ('Secciones de diseños propios y colección de dibujos para captar clientes.', 1),
    ('API REST Spring Boot con sistema de reservas y confirmaciones automáticas.', 2),
    ('Seguridad basada en roles con Spring Security y despliegue con Docker.', 3)
) AS h(highlight, pos)
WHERE projects.slug = 'muthabara';
