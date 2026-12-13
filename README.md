# AuthIdenta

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
   - **Redirect URLs**: inclou l'URL local i `https://DOMINI.netlify.app/*`, després també el domini propi. Assegura't que la configuració permeti el callback de verificació amb el paràmetre `authorization_id`.

L'aplicació utilitza aquests retorns:
- Verificació i inici de sessió: `#login`
- Quan el registre s'inicia des d'una sol·licitud OAuth, el retorn de verificació també conserva `authorization_id` per reprendre el consentiment.
- Recuperació de contrasenya: l'URL base de l'aplicació (Supabase retorna el token de recuperació al fragment de la URL i l'aplicació obre el formulari després de validar la sessió).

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
5. `APP_URL` apunta automàticament a l'arrel del domini.

El fitxer `netlify.toml` configura publicació estàtica i fallback.

## 5. Servidor OAuth i consentiment

La pantalla `/oauth/consent` implementa el flux del servidor OAuth de Supabase amb les APIs oficials de `supabase-js` (`getAuthorizationDetails`, `approveAuthorization` i `denyAuthorization`). El projecte carrega `@supabase/supabase-js` 2.120.0 des d’ESM CDN; aquesta versió és necessària per a les APIs del servidor OAuth.

1. A **Authentication > OAuth Server**, activa OAuth Server i defineix **Authorization Path** com `/oauth/consent`.
2. Comprova que **Site URL** sigui l’origen públic d’AuthIdenta i que Noteflow55 estigui registrada com a Public Client amb els seus Redirect URLs exactes.
3. Executa o torna a executar [`database/schema.sql`](database/schema.sql) a Supabase. Les polítiques RLS d’`profiles` rebutgen tokens OAuth (`client_id`) i mantenen l’accés de les sessions normals d’AuthIdenta.
4. Les dades/permisos que es mostren es llegeixen de l’autorització real de Supabase. Els scopes OIDC no concedeixen accés a taules: qualsevol accés de base de dades s’ha de controlar amb polítiques RLS.

Netlify ha de servir `index.html` per a `/oauth/consent`; el fallback ja està configurat a `netlify.toml`. Els recursos estàtics fan servir rutes absolutes perquè funcionin també en aquesta ruta niada.

## 6. Registre de serveis OAuth autoritzats

La columna `profiles.services` desa els identificadors interns dels serveis que l’usuari ha autoritzat. Per a una base de dades existent, executa manualment [`database/migrations/20261213_profiles_services.sql`](database/migrations/20261213_profiles_services.sql) i [`database/migrations/20261213_revoke_oauth_service.sql`](database/migrations/20261213_revoke_oauth_service.sql) a Supabase; per a una instal·lació nova, `database/schema.sql` ja inclou els canvis. Les funcions SQL que registren o treuen serveis només les pot executar `service_role`.

El registre es fa a [`supabase/functions/oauth-consent-approve/index.ts`](supabase/functions/oauth-consent-approve/index.ts): valida el token i la sol·licitud pendent amb Supabase Auth, obté el `client_id` retornat per Auth, aprova la sol·licitud i només llavors registra el servei via RPC. La decisió de rebutjar continua passant directament per `denyAuthorization` i no modifica `services`.

La revocació es fa des de la llista de serveis de l’espai privat. `oauth-revoke-service` valida la sessió de l’usuari i crida `auth.oauth.revokeGrant(clientId)`, que invalida les sessions i els refresh tokens OAuth d’aquell servei; després treu el seu identificador de `profiles.services`. No esborra les dades que el servei ja hagi desat: cal eliminar-les al mateix servei.

Cal configurar al servidor Supabase `NOTEFLOW55_OAUTH_CLIENT_ID` amb l’ID exacte de Noteflow55 i, només si EstudiPro està registrat, `ESTUDIPRO_OAUTH_CLIENT_ID` amb el seu ID exacte. Aquests valors no són al repositori i no es dedueixen del nom visible del client. Un client no mapejat es rebutja sense aprovar-lo ni revocar-lo. Les dues funcions validen els JWT dels usuaris internament i necessiten `SUPABASE_SERVICE_ROLE_KEY` només com a secret del backend. No posis aquesta clau a Netlify ni al navegador.

Amb la CLI vinculada al projecte, configura els IDs i desplega les funcions:

```powershell
supabase secrets set NOTEFLOW55_OAUTH_CLIENT_ID="ID_NOTEFLOW55"
# Executa aquesta ordre només si EstudiPro ja està registrat:
supabase secrets set ESTUDIPRO_OAUTH_CLIENT_ID="ID_ESTUDIPRO"
supabase functions deploy oauth-consent-approve --no-verify-jwt
supabase functions deploy oauth-revoke-service --no-verify-jwt
```

Substitueix cada valor per `Client ID` de l’aplicació corresponent al Dashboard. Si encara no has vinculat la CLI al projecte, executa `supabase link --project-ref <project-ref>` abans.

La URL i la clau administrativa necessàries per les funcions són secrets disponibles al runtime d’Edge Functions de Supabase; no cal copiar-les a Netlify.

## 7. Eliminació segura del compte

L'eliminació requereix privilegis administratius i mai s'ha d'executar amb `service_role` al navegador.

La funció [`supabase/functions/delete-account/index.ts`](supabase/functions/delete-account/index.ts) valida el token de sessió amb Supabase Auth i elimina l'usuari amb `auth.admin.deleteUser` al servidor. La clau `service_role` mai no s'envia al navegador.

1. Installa i inicia la CLI oficial de Supabase.
2. Vincula el projecte amb `supabase link --project-ref <project-ref>`.
3. Deploya:
   `supabase functions deploy delete-account --no-verify-jwt`

`--no-verify-jwt` desactiva només la validació del gateway: la funció comprova el token amb `auth.getUser` abans d'eliminar res. La clau pública `apikey` arriba a la funció amb `supabase.functions.invoke`; no cal desar-la com a secret. A **Supabase Edge Functions**, comprova que hi siguin disponibles els secrets `SUPABASE_URL` i `SUPABASE_SERVICE_ROLE_KEY`.

Sense desplegar aquesta funció, el botó mostra un error i no simula una eliminació real.

## 8. Estructura

- `index.html`: pantalles i formularis.
- `css/styles.css`: disseny i responsive.
- `js/config.js`: única centralització de credencials públiques.
- `js/supabase.js`: client oficial.
- `js/auth.js`: API interna d'autenticació reutilitzable.
- `js/oauth-consent.js`: càrrega i decisions de la pantalla de consentiment OAuth.
- `js/validation.js`: validacions compartides.
- `js/ui.js`: navegació i components visuals.
- `js/app.js`: coordinació i gestió d'esdeveniments.
- `database/schema.sql`: taula, RLS, índex i triggers.
- `database/migrations/20261213_profiles_services.sql`: migració de serveis OAuth per a projectes existents.
- `database/migrations/20261213_revoke_oauth_service.sql`: funció SQL per retirar el registre després de revocar OAuth.
- `supabase/functions/delete-account`: eliminació administrativa segura.
- `supabase/functions/oauth-consent-approve`: aprovació i registre segur dels serveis OAuth.
- `supabase/functions/oauth-revoke-service`: revocació segura de les autoritzacions dels serveis OAuth.

## 9. API reutilitzable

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

## 10. Verificació funcional

1. Des de Noteflow55, inicia OAuth amb un correu sense compte, crea'l, verifica el correu i comprova que torna a la mateixa sol·licitud de consentiment.
2. Registra un usuari nou directament i comprova el correu.
3. Confirma que no pots iniciar sessió abans de verificar.
4. Verifica amb l'enllaç i inicia sessió.
5. Recarrega la pàgina i comprova la persistència.
6. Recupera la contrasenya i prova el nou valor.
7. Canvia i tanca la sessió.
8. Comprova les proves RLS des de diferents sessions.

No exposis mai `SUPABASE_SERVICE_ROLE_KEY` a aquest repositori ni a cap fitxer JavaScript del navegador.
