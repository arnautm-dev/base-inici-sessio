# AuthBase

Base estàtica d'autenticació amb HTML, CSS i JavaScript pur. Utilitza Supabase Auth i Supabase Database; no inclou backend pròpi.

## 1. Crear i configurar Supabase

1. Crea un projecte a <https://supabase.com/>.
2. A **Project Settings > API**, copia **Project URL** i la clau pública **anon** o **publishable**.
3. A **SQL Editor**, executa completament [`database/schema.sql`](database/schema.sql).
4. Edita [`js/config.js`](js/config.js) i substitueix els dos valors placeholders:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
5. A **Authentication > URL Configuration**, defineix:
   - **Site URL**: l'URL local o de producció.
   - **Redirect URLs**: inclou l'URL local i `https://DOMINI.netlify.app/*`, després també el domini propi.

L'aplicació utilitza aquests retorns:
- Verificació i inici de sessió: `#login`
- Recuperació de contrasenya: `#reset-password`

## 2. Configurar el correu

En desenvolupament pots utilitzar el servei per defecte de Supabase. Per a producció:

1. **Authentication > Email Templates**: personalitza els correus.
2. **Authentication > Providers > Email**: activa Email i confirma l'opció de verificació.
3. Configura SMTP propi a **Project Settings > Auth > SMTP Settings** si cal.

## 3. Executar localment

Els mòduls ES només funcionen correctament quan s'allotja el directori amb un servidor HTTP. Per exemple:

```powershell
python -m http.server 8080
```

Obre `http://localhost:8080`. Si fas servir un altre port, afegeix el correu de redirecció corresponent a Supabase.

## 4. Desplegar a Netlify

1. Puja el directori a Git i importa'l a Netlify.
2. Configura **Build command** buit i **Publish directory** `.`.
3. Desplega.
4. Afegeix l'URL generada i el domini propi a Supabase URL Configuration.
5. Actualitza `APP_URL` es calcula automàticament des de `window.location`.

El fitxer `netlify.toml` configura publicació estàtica i fallback.

## 5. Eliminació segura del compte

L'eliminació requereix privilegis administratius i mai s'ha d'executar amb `service_role` al navegador.

La preparació està a [`supabase/functions/delete-account/index.ts`](supabase/functions/delete-account/index.ts):

1. Installa i inicia la CLI oficial de Supabase.
2. Vincula el projecte amb `supabase link --project-ref <project-ref>`.
3. Desa el secret: `supabase secrets set SUPABASE_ANON_KEY=<anon-key>`.
4. Deploya:
   `supabase functions deploy delete-account --no-verify-jwt`

Com que la funció valida el JWT manualment amb `getUser`, es pot desplegar amb `--no-verify-jwt`. A **Supabase Edge Functions**, assegura't que els secrets automàtics `SUPABASE_URL` i `SUPABASE_SERVICE_ROLE_KEY` estan disponibles.

Sense desplegar aquesta funció, el botó mostra un error i no simula una eliminació real.

## 6. Estructura

- `index.html`: pantalles i formularis.
- `css/styles.css`: disseny i responsive.
- `js/config.js`: única centralització de credencials públiques.
- `js/supabase.js`: client oficial.
- `js/auth.js`: API interna d'autenticació reutilitzable.
- `js/validation.js`: validacions compartides.
- `js/ui.js`: navegació i components visuals.
- `js/app.js`: coordinació i gestió d'esdeveniments.
- `database/schema.sql`: taula, RLS, índex i triggers.
- `supabase/functions/delete-account`: eliminació administrativa segura.

## 7. API reutilitzable

`js/auth.js` ofereix:

- `signUp(userData)`
- `signIn(email, password)`
- `signOut()`
- `resetPassword(email)`
- `updatePassword(newPassword)`
- `resendVerification(email)`
- `getCurrentUser()`
- `getCurrentSession()`
- `isAuthenticated()`
- `getProfile(userId)`
- `isUsernameAvailable(username)`
- `deleteAccount()`

Per reutilitzar-la, importa les funcions necessàries i deixa `app.js` exclusivament com a adaptador de UI. `auth.js` no accedeix a elements HTML.

## 8. Verificació funcional

1. Registra un usuari nou i comprova el correu.
2. Confirma que no pots iniciar sessió abans de verificar.
3. Verifica amb l'enllaç i inicia sessió.
4. Recarrega la pàgina i comprova la persistència.
5. Recupera la contrasenya i prova el nou valor.
6. Canvia i tanca la sessió.
7. Comprova les proves RLS des de diferents sessions.

No exposis mai `SUPABASE_SERVICE_ROLE_KEY` a aquest repositori ni a cap fitxer JavaScript del navegador.
