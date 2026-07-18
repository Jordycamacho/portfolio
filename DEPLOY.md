# Despliegue automatizado

Cada `git push` a `main` dispara GitHub Actions:

1. Compila backend (Maven) y frontend (Vite).
2. Por SSH entra al VPS, hace `git pull` y `docker compose up -d --build`.

## 1. En el VPS (una sola vez)

```bash
# Clona el repo donde quieras (ejemplo)
git clone git@github.com:Jordycamacho/portfolio.git /opt/portfolio
cd /opt/portfolio

# Crea los .env de producción (NO van a GitHub)
cp .env.example .env
cp backend/.env.example backend/.env
# Edita backend/.env: DB_PASSWORD fuerte, MAIL_PASSWORD (Resend), CORS con tu dominio

# DNS apuntando al VPS:
#   jordycamacho.dev  → IP del VPS
#   www.jordycamacho.dev → IP del VPS
#   api.jordycamacho.dev → IP del VPS

docker compose up -d --build
```

Para desarrollo local sigue usando:

```bash
docker compose -f docker-compose.dev.yml up -d --build
```

## 2. Secrets en GitHub

Repo → **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Ejemplo | Qué es |
|--------|---------|--------|
| `VPS_HOST` | `1.2.3.4` | IP o hostname del VPS |
| `VPS_USER` | `jordy` | Usuario SSH del VPS |
| `VPS_SSH_KEY` | `-----BEGIN OPENSSH PRIVATE KEY-----...` | Clave **privada** completa (la del VPS, no la de GitHub) |
| `PORTFOLIO_PATH` | `/opt/portfolio` | Ruta absoluta del clone en el VPS |

Opcional (Variables):

| Variable | Ejemplo |
|----------|---------|
| `VITE_API_URL` | `https://api.jordycamacho.dev` |
| `VITE_SITE_URL` | `https://jordycamacho.dev` |

## 3. Acceso SSH del Actions al VPS

En el VPS, la clave pública correspondiente a `VPS_SSH_KEY` debe estar en `~/.ssh/authorized_keys` del usuario `VPS_USER`.

Prueba desde tu PC:

```bash
ssh -i ~/.ssh/clave_vps $VPS_USER@$VPS_HOST "cd $PORTFOLIO_PATH && git status"
```

## 4. Flujo diario

```bash
git add .
git commit -m "mensaje"
git push origin main
```

Ve el progreso en: https://github.com/Jordycamacho/portfolio/actions

## Importante

- Los `.env` **nunca** se suben a GitHub (están en `.gitignore`).
- En el VPS mantén `backend/.env` a mano (contraseñas reales).
- Hasta que configures DNS + secrets, el workflow puede fallar en el job `deploy`; el build seguirá validando el código.
