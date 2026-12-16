const ca = {
  search: "Cerca a la documentació",
  searchLabel: "Cercar",
  noResults: "No s'ha trobat cap resultat.",
  previous: "Anterior",
  next: "Següent",
  onPage: "En aquesta pàgina",
  copy: "Copiar",
  copied: "Copiat",
  switchTo: "Canviar a anglès",
};

const en = {
  search: "Search the documentation",
  searchLabel: "Search",
  noResults: "No results found.",
  previous: "Previous",
  next: "Next",
  onPage: "On this page",
  copy: "Copy",
  copied: "Copied",
  switchTo: "Switch to Catalan",
};

const navCA = [
  ["Introducció", [
    ["", "Introducció"],
    ["que-es-authidenta", "Què és AuthIdenta"],
    ["com-funciona", "Com funciona"],
    ["conceptes-basics", "Conceptes bàsics"],
    ["avantatges", "Avantatges i casos d'ús"],
    ["arquitectura", "Arquitectura"],
  ]],
  ["Per als usuaris", [
    ["comptes", "Comptes"],
    ["registre", "Crear un compte"],
    ["iniciar-sessio", "Iniciar sessió"],
    ["gestio-compte", "Gestió del compte"],
    ["verificacio", "Verificació"],
    ["recuperacio-compte", "Recuperar l'accés"],
    ["autoritzacions", "Autoritzacions"],
    ["permisos", "Gestió dels permisos"],
    ["privacitat", "Privacitat i dades"],
    ["seguretat-compte", "Seguretat del compte"],
  ]],
  ["OAuth i OIDC", [
    ["oauth", "OAuth 2.0"],
    ["openid-connect", "OpenID Connect"],
    ["flux-autorizacio", "Flux d'autorització"],
    ["authorization-code", "Authorization Code Flow"],
    ["pkce", "PKCE"],
    ["consentiment", "Consentiment"],
    ["scopes", "Scopes i permisos"],
    ["tokens", "Tokens i sessions"],
    ["callbacks", "Redireccions i callbacks"],
    ["sessions", "Sessions"],
    ["revocacio", "Revocació"],
  ]],
  ["Desenvolupadors", [
    ["desenvolupadors", "Introducció"],
    ["sollicitar-integracio", "Sol·licitar una integració"],
    ["primer-projecte", "Preparar un projecte"],
    ["implementar-oauth", "Implementar OAuth"],
    ["flux-integracio", "Flux complet d'integració"],
    ["dades-usuari", "Dades d'usuari"],
    ["gestio-errors", "Gestió d'errors"],
    ["bones-practiques", "Bones pràctiques"],
    ["proves", "Proves i depuració"],
    ["compatibilitat", "Compatibilitat i requisits"],
  ]],
  ["Referència tècnica", [
    ["referencia", "Introducció"],
    ["endpoints", "Endpoints disponibles"],
    ["parametres", "Paràmetres i camps"],
    ["respostes", "Respostes del sistema"],
    ["codis-error", "Codis d'error"],
    ["scopes-disponibles", "Scopes disponibles"],
    ["dades-perfil", "Dades del perfil"],
  ]],
  ["Seguretat i ajuda", [
    ["seguretat", "Seguretat"],
    ["proteccio-dades", "Protecció de dades"],
    ["proteccio-tokens", "Protecció dels tokens"],
    ["riscos-oauth", "Riscos OAuth"],
    ["privacitat-desenvolupadors", "Responsabilitats del desenvolupador"],
    ["gestio-permisos", "Principis de permisos"],
    ["faq", "Preguntes freqüents"],
    ["problemes-frequents", "Problemes freqüents"],
    ["glossari", "Glossari"],
    ["canvis", "Canvis i actualitzacions"],
    ["contacte", "Contacte i suport"],
  ]],
];

const navEN = [
  ["Introduction", [
    ["", "Introduction"],
    ["que-es-authidenta", "What is AuthIdenta"],
    ["com-funciona", "How it works"],
    ["conceptes-basics", "Core concepts"],
    ["avantatges", "Benefits and use cases"],
    ["arquitectura", "Architecture"],
  ]],
  ["For users", [
    ["comptes", "Accounts"],
    ["registre", "Create an account"],
    ["iniciar-sessio", "Sign in"],
    ["gestio-compte", "Account management"],
    ["verificacio", "Verification"],
    ["recuperacio-compte", "Recover access"],
    ["autoritzacions", "Authorizations"],
    ["permisos", "Permission management"],
    ["privacitat", "Privacy and data"],
    ["seguretat-compte", "Account security"],
  ]],
  ["OAuth and OIDC", [
    ["oauth", "OAuth 2.0"],
    ["openid-connect", "OpenID Connect"],
    ["flux-autorizacio", "Authorization flow"],
    ["authorization-code", "Authorization Code Flow"],
    ["pkce", "PKCE"],
    ["consentiment", "Consent"],
    ["scopes", "Scopes and permissions"],
    ["tokens", "Tokens and sessions"],
    ["callbacks", "Redirects and callbacks"],
    ["sessions", "Sessions"],
    ["revocacio", "Revocation"],
  ]],
  ["Developers", [
    ["desenvolupadors", "Introduction"],
    ["sollicitar-integracio", "Request an integration"],
    ["primer-projecte", "Prepare a project"],
    ["implementar-oauth", "Implement OAuth"],
    ["flux-integracio", "Complete integration flow"],
    ["dades-usuari", "User data"],
    ["gestio-errors", "Error handling"],
    ["bones-practiques", "Best practices"],
    ["proves", "Testing and debugging"],
    ["compatibilitat", "Compatibility and requirements"],
  ]],
  ["Technical reference", [
    ["referencia", "Introduction"],
    ["endpoints", "Available endpoints"],
    ["parametres", "Parameters and fields"],
    ["respostes", "System responses"],
    ["codis-error", "Error codes"],
    ["scopes-disponibles", "Available scopes"],
    ["dades-perfil", "Profile data"],
  ]],
  ["Security and help", [
    ["seguretat", "Security"],
    ["proteccio-dades", "Data protection"],
    ["proteccio-tokens", "Token protection"],
    ["riscos-oauth", "OAuth risks"],
    ["privacitat-desenvolupadors", "Developer responsibilities"],
    ["gestio-permisos", "Permission principles"],
    ["faq", "Frequently asked questions"],
    ["problemes-frequents", "Common problems"],
    ["glossari", "Glossary"],
    ["canvis", "Changes and updates"],
    ["contacte", "Contact and support"],
  ]],
];

function caText(title, intro, sections) { return { title, intro, sections }; }
function enText(title, intro, sections) { return { title, intro, sections }; }

const actual = {
  ca: {
    profile: ["nom complet", "nom d'usuari", "correu", "data de naixement", "gènere", "telèfon opcional", "país", "marca de serveis autoritzats"],
    scopes: ["openid", "email", "profile", "phone"],
  },
  en: {
    profile: ["full name", "username", "email", "birth date", "gender", "optional phone", "country", "authorized service markers"],
    scopes: ["openid", "email", "profile", "phone"],
  },
};

function introCommonCA() {
  return [
    { h2: "Què proporciona el servei", p: "AuthIdenta centralitza la identitat i l'inici de sessió. Amb un compte verificat, una aplicació pot iniciar una sol·licitud d'autorització i l'usuari pot decidir si concedeix l'accés que s'indica." },
    { h2: "Abast real d'aquesta implementació", p: "Aquest projecte és una aplicació estàtica amb Supabase Auth i Supabase Database. OAuth i el consentiment utilitzen les APIs oficials de supabase-js 2.120.0 i un conjunt d'Edge Functions per a operacions que requereixen confiança administrativa." },
  ];
}

function introCommonEN() {
  return [
    { h2: "What the service provides", p: "AuthIdenta centralizes identity and sign-in. With a verified account, an application can start an authorization request and the user can decide whether to grant the requested access." },
    { h2: "Real scope of this implementation", p: "This project is a static application using Supabase Auth and Supabase Database. OAuth and consent use the official supabase-js 2.120.0 APIs and Edge Functions for operations that require administrative trust." },
  ];
}

const pageData = {
  "": {
    ca: caText("Documentació d'AuthIdenta", "Descobreix com funciona el servei, gestiona el teu compte i integra una aplicació compatible.", [
      ...introCommonCA(),
      { h2: "Comença per aquí", links: [
        ["que-es-authidenta", "Què és AuthIdenta"],
        ["com-funciona", "Com funciona"],
        ["comptes", "Documentació per a usuaris"],
        ["desenvolupadors", "Documentació per a desenvolupadors"],
        ["sollicitar-integracio", "Sol·licitar una integració"],
        ["faq", "Preguntes freqüents"],
      ] },
      { h2: "Categories", links: [
        ["oauth", "OAuth i OpenID Connect"],
        ["seguretat", "Seguretat i protecció de dades"],
        ["privacitat", "Privacitat"],
        ["contacte", "Contacte i suport"],
      ] },
    ]),
    en: enText("AuthIdenta documentation", "Learn how the service works, manage your account, and integrate a compatible application.", [
      ...introCommonEN(),
      { h2: "Start here", links: [
        ["que-es-authidenta", "What is AuthIdenta"],
        ["com-funciona", "How it works"],
        ["comptes", "Documentation for users"],
        ["desenvolupadors", "Documentation for developers"],
        ["sollicitar-integracio", "Request an integration"],
        ["faq", "Frequently asked questions"],
      ] },
      { h2: "Categories", links: [
        ["oauth", "OAuth and OpenID Connect"],
        ["seguretat", "Security and data protection"],
        ["privacitat", "Privacy"],
        ["contacte", "Contact and support"],
      ] },
    ]),
  },
};

function register(caTitle, caIntro, caSections, enTitle, enIntro, enSections) {
  const slug = arguments.callee.currentSlug;
  pageData[slug] = {
    ca: caText(caTitle, caIntro, caSections),
    en: enText(enTitle, enIntro, enSections),
  };
}

function add(slug, caPage, enPage) {
  pageData[slug] = { ca: caPage, en: enPage };
}

add("que-es-authidenta",
  caText("Què és AuthIdenta?", "AuthIdenta és el proveïdor central d'identitat i autenticació del projecte.", [
    { h2: "Identitat i autenticació", p: "Un proveïdor d'identitat identifica qui és l'usuari i comprova les seves credencials. L'autenticació respon si qui inicia la sessió és aquesta persona. L'autorització respon què pot fer una aplicació després." },
    { h2: "Un compte i una sessió", p: "El compte és el registre persistent de l'usuari i les dades associades. Una sessió representa una autenticació activa en un moment determinat. Tancar la sessió no elimina el compte." },
    { h2: "Com poden compartir identitat les aplicacions", p: "Una aplicació compatible redirigeix l'usuari a AuthIdenta i indica els permisos que necessita. AuthIdenta mostra un consentiment i, si l'usuari autoritza, retorna el procés a l'aplicació mitjançant el servei OAuth configurat." },
    { h2: "Avantatges i límits", p: "Els usuaris reutilitzen les seves dades verificades i poden revocar l'accés d'un servei. Les aplicacions no reben contrasenyes i poden basar la integració en el flux autoritzat. Els mòduls no implementats no estan disponibles: no s'ha de suposar una API pública sense confirmar-la al codi i al Dashboard." },
  ]),
  enText("What is AuthIdenta?", "AuthIdenta is the central identity and authentication provider for this project.", [
    { h2: "Identity and authentication", p: "An identity provider identifies the user and verifies their credentials. Authentication answers whether the sign-in party is that person. Authorization answers what an application may do afterwards." },
    { h2: "Account and session", p: "The account is the persistent user record and its associated data. A session represents an active authentication at a given time. Signing out does not delete the account." },
    { h2: "How applications share identity", p: "A compatible application redirects the user to AuthIdenta and states which permissions it needs. AuthIdenta shows a consent screen and, when the user approves, returns the process to the application through the configured OAuth service." },
    { h2: "Benefits and limits", p: "Users reuse their verified details and can revoke a service's access. Applications never receive passwords and can rely on the authorized flow. Features not implemented in the code or dashboard are unavailable and must not be assumed to exist." },
  ])
);

add("com-funciona",
  caText("Com funciona", "Recorregut real des que una aplicació inicia la sessió fins que l'autorització torna al servei.", [
    { h2: "Recorregut complet", diagram: ["Usuari entra a l'aplicació", "L'aplicació inicia OAuth", "Redirecció a AuthIdenta", "Usuari inicia o verifica sessió", "Mostra del consentiment", "Aprova o rebutja", "Retorn a l'aplicació"] },
    { h2: "1. Sol·licitud inicial", p: "La sol·licitud s'inicia des de l'aplicació i porta un identificador d'autorització provisional gestionat per Supabase. El projecte també conserva aquest identificador quan l'usuari ha de registrar-se o verificar el correu." },
    { h2: "2. Identificació", p: "AuthIdenta comprova la sessió existent. Si no n'hi ha, mostra l'inici de sessió i, després d'una autenticació amb contrasenya, verifica que el correu de l'usuari està confirmat." },
    { h2: "3. Consentiment i decisió", p: "La pantalla llegeix els detalls reals de la sol·licitud amb getAuthorizationDetails. Presenta el nom del client, l'adreça de retorn i els scopes sol·licitats. Rebutjar crida denyAuthorization; aprovar passa per l'Edge Function segura." },
    { h2: "4. Retorn", p: "Supabase aprova o rebutja l'autorització i retorna una URL de destinació. AuthIdenta redirigeix el navegador allà. Si falta la destinació o la sol·licitud no coincideix, el procés s'atura." },
  ]),
  enText("How it works", "The real journey from an application starting sign-in until authorization returns to the service.", [
    { h2: "Complete journey", diagram: ["User enters app", "App starts OAuth", "Redirect to AuthIdenta", "User signs in or verifies", "Consent screen", "Approve or deny", "Return to app"] },
    { h2: "1. Initial request", p: "The application starts a request carrying a pending authorization identifier managed by Supabase. The project preserves this identifier if the user needs to register or verify email." },
    { h2: "2. Identification", p: "AuthIdenta checks for an existing session. Without one it shows sign-in and, after password authentication, requires the user's email to be confirmed." },
    { h2: "3. Consent and decision", p: "The screen loads real request details using getAuthorizationDetails. It shows the client name, return address, and requested scopes. Denying calls denyAuthorization; approval goes through the trusted Edge Function." },
    { h2: "4. Return", p: "Supabase approves or denies authorization and returns a destination URL. AuthIdenta sends the browser there. Missing destinations or mismatched requests stop the process." },
  ])
);

add("conceptes-basics",
  caText("Conceptes bàsics", "Definicions mínimes per entendre sessions, identificació, OAuth i permisos.", [
    { h2: "Compte", p: "Un registre persistent d'usuari amb perfil i dades d'autenticació." },
    { h2: "Sessió", p: "Una autenticació activa amb access i refresh token gestionada per Supabase. La persistència i la renovació estan configurades al client." },
    { h2: "Client OAuth", p: "L'aplicació que sol·licita autorització. Ha d'estar registrada al Supabase OAuth Server i té una redirecció exacta." },
    { h2: "Authorization server", p: "El component de Supabase que valida l'autorització i emet el resultat del flux." },
    { h2: "Resource server", p: "El servei que rep posteriorment l'autorització i decideix l'accés a les seves dades. AuthIdenta no concedeix accés addicional a les seves taules només pel scope." },
  ]),
  enText("Core concepts", "Minimum definitions for accounts, sessions, OAuth, and permissions.", [
    { h2: "Account", p: "A persistent user record with profile and authentication data." },
    { h2: "Session", p: "An active authentication with access and refresh tokens managed by Supabase. The client enables persistence and automatic refresh." },
    { h2: "OAuth client", p: "The application requesting authorization. It must be registered in the Supabase OAuth Server with exact redirect URLs." },
    { h2: "Authorization server", p: "The Supabase component that validates authorization and completes the flow." },
    { h2: "Resource server", p: "The service that subsequently receives authorization and controls access to its own data. AuthIdenta does not grant table access merely through a scope." },
  ])
);

add("arquitectura",
  caText("Arquitectura del servei", "Vista conceptual dels components que participen sense exposar secrets ni infraestructura interna.", [
    { h2: "Components implementats", diagram: ["Interfície HTML/CSS/JS", "Client Supabase", "Supabase Auth", "Perfil i RLS", "Edge Functions"] },
    { h2: "Dades i lògica", p: "La taula profiles emmagatzema el perfil i un array de serveis autoritzats. Les polítiques RLS permeten al propietari autenticat llegir i modificar camps controlats, però rebutgen les sessions que porten un client_id OAuth." },
    { h2: "Operacions sensibles", p: "Les Edge Functions validen sessions i utilitzen secrets de servidor per aprovar OAuth, revocar grants i eliminar un compte. Les claus administratives no passen al navegador." },
  ]),
  enText("Service architecture", "Conceptual view of participating components without exposing secrets or internal infrastructure.", [
    { h2: "Implemented components", diagram: ["HTML/CSS/JS interface", "Supabase client", "Supabase Auth", "Profile and RLS", "Edge Functions"] },
    { h2: "Data and logic", p: "The profiles table stores the profile and an array of authorized services. RLS policies let the authenticated owner read and update allowed fields while rejecting sessions carrying an OAuth client_id." },
    { h2: "Sensitive operations", p: "Edge Functions validate sessions and use server secrets to approve OAuth, revoke grants, and delete an account. Administrative keys never reach the browser." },
  ])
);

add("comptes",
  caText("Comptes d'AuthIdenta", "Què és un compte i quines dades gestiona aquesta implementació.", [
    { h2: "Dades obligatòries", p: "El registre demana nom i cognoms, nom d'usuari, correu, data de naixement, gènere, país i contrasenya. El telèfon és opcional." },
    { h2: "Dades de perfil", p: "El perfil es desa a public.profiles i està vinculat a l'identificador de Supabase Auth. També conté serveis autoritzats i dades temporals de creació i actualització." },
    { h2: "Comptes i aplicacions", p: "Una aplicació no obté el perfil privat només perquè existeixi l'usuari. Ha d'estar registrada i passar un flux OAuth amb consentiment segons els scopes disponibles." },
  ]),
  enText("AuthIdenta accounts", "What an account is and which data this implementation manages.", [
    { h2: "Required data", p: "Registration asks for full name, username, email, birth date, gender, country, and password. Phone is optional." },
    { h2: "Profile data", p: "The profile is stored in public.profiles and linked to the Supabase Auth identifier. It also contains authorized services and creation/update timestamps." },
    { h2: "Accounts and applications", p: "An application does not receive the private profile merely because a user exists. It must be registered and complete an OAuth flow with consent according to available scopes." },
  ])
);

add("registre",
  caText("Crear un compte", "El registre valida les dades al navegador i crea el perfil mitjançant un trigger de Supabase.", [
    { h2: "Dades i validació", p: "El nom d'usuari té entre 3 i 30 caràcters i només admet lletres ASCII, números, punts i guions baixos. La contrasenya requereix mínim 8 caràcters amb majúscula, minúscula i número." },
    { h2: "Disponibilitat del nom d'usuari", p: "Abans d'enviar el registre, el projecte crida la funció is_username_available. Supabase també aplica una restricció única sense distingir majúscules i minúscules." },
    { h2: "Verificació", p: "Després del registre, l'usuari ha de verificar el correu. Si el compte comença des d'una sol·licitud OAuth, l'enllaç conserva authorization_id perquè el consentiment continuï després." },
    { h2: "Abans de continuar", warning: "No utilitzis un correu sense accés real. Sense verificació, aquest projecte impedeix iniciar sessió i executar operacions privades." },
  ]),
  enText("Create an account", "Registration validates browser data and creates the profile through a Supabase trigger.", [
    { h2: "Data and validation", p: "The username is 3–30 characters and permits only ASCII letters, digits, dots, and underscores. The password requires at least 8 characters with uppercase, lowercase, and a digit." },
    { h2: "Username availability", p: "Before submitting registration, the project calls is_username_available. Supabase also enforces a case-insensitive unique username constraint." },
    { h2: "Verification", p: "After registration, the user must verify email. If the account starts from an OAuth request, the link preserves authorization_id so consent can continue afterwards." },
    { h2: "Before continuing", warning: "Do not use an email address you cannot access. This project prevents unverified users from signing in or performing private operations." },
  ])
);

add("iniciar-sessio",
  caText("Iniciar sessió", "L'usuari pot iniciar sessió amb correu o nom d'usuari.", [
    { h2: "Resolució del nom d'usuari", p: "Quan l'identificador no conté una @, el projecte crida get_email_by_username. Aquesta funció només està disponible a sessions normals i no accepta una sessió OAuth." },
    { h2: "Verificació obligatòria", p: "Supabase pot crear una sessió tècnica, però l'aplicació comprova email_confirmed_at i tanca la sessió si el correu no està verificat." },
    { h2: "Persistència", p: "El client Supabase conserva la sessió, refresca tokens quan correspon i detecta el token a la URL." },
  ]),
  enText("Sign in", "Users can sign in with an email address or username.", [
    { h2: "Username resolution", p: "When the identifier does not contain @, the project calls get_email_by_username. This function is available only to normal sessions and rejects OAuth sessions." },
    { h2: "Required verification", p: "Supabase may create a technical session, but the application checks email_confirmed_at and signs out if email is unverified." },
    { h2: "Persistence", p: "The Supabase client persists the session, refreshes tokens when appropriate, and detects session data in the URL." },
  ])
);

add("gestio-compte",
  caText("Gestió del compte", "El compte disposa de modificació de perfil, canvi de contrasenya i eliminació.", [
    { h2: "Modificar dades", p: "Nom, data de naixement, gènere, telèfon i país són modificables. Nom d'usuari i correu no es poden modificar des d'aquesta interfície." },
    { h2: "Canviar contrasenya", p: "L'usuari autenticat pot cridar updateUser amb una nova contrasenya. La vista recupera i valida la mateixa política de força." },
    { h2: "Eliminar el compte", p: "La eliminació passa per l'Edge Function delete-account i exigeix una sessió normal verificada. La funció no admet sessions identificades amb client_id OAuth i utilitza el rol administratiu només al servidor." },
  ]),
  enText("Account management", "The account supports profile editing, password changes, and deletion.", [
    { h2: "Edit data", p: "Full name, birth date, gender, phone, and country are editable. Username and email cannot be changed through this interface." },
    { h2: "Change password", p: "An authenticated user can call updateUser with a new password. The interface validates the same strength policy." },
    { h2: "Delete account", p: "Deletion goes through delete-account and requires a verified normal session. The function rejects sessions carrying an OAuth client_id and uses the administrative role only on the server." },
  ])
);

add("verificacio",
  caText("Verificació del correu", "La verificació confirma que el correu pertany a l'usuari i activa el flux privat.", [
    { h2: "Després del registre", p: "AuthIdenta mostra l'adreça i permet reenviar el correu. El reenviament manté authorization_id si existeix." },
    { h2: "Retorn", p: "Els enllaços redirigeixen a l'arrel i després al fragment d'inici de sessió o recuperació segons el tipus." },
    { h2: "En cas de problemes", p: "Si l'enllaç ha caducat, sol·licita'n un de nou. No creus comptes alternatius per evitar la verificació." },
  ]),
  enText("Email verification", "Verification proves that the email belongs to the user and enables the private flow.", [
    { h2: "After registration", p: "AuthIdenta shows the address and lets the user resend email. Resending preserves authorization_id when present." },
    { h2: "Return", p: "Links return to the app root and then to the sign-in or password recovery fragment based on the type." },
    { h2: "Troubleshooting", p: "If a link expired, request a new one. Do not create alternate accounts to bypass verification." },
  ])
);

add("recuperacio-compte",
  caText("Recuperació de l'accés", "El projecte sol·licita un enllaç de recuperació sense revelar si l'adreça existeix.", [
    { h2: "Sol·licitud", p: "resetPasswordForEmail envia l'enllaç amb APP_URL com a destinació configurada." },
    { h2: "Resposta homogènia", p: "La interfície mostra el mateix missatge independentment de si el correu té un compte." },
    { h2: "Nova contrasenya", p: "Quan el link activa PASSWORD_RECOVERY, la pantalla de nova contrasenya valida la política i actualitza el compte." },
  ]),
  enText("Recover access", "The project requests a recovery link without revealing whether the address exists.", [
    { h2: "Request", p: "resetPasswordForEmail sends the link with APP_URL as its configured destination." },
    { h2: "Consistent response", p: "The interface shows the same message regardless of whether the email belongs to an account." },
    { h2: "New password", p: "When the link triggers PASSWORD_RECOVERY, the new-password screen applies validation and updates the account." },
  ])
);

add("oauth",
  caText("OAuth 2.0", "OAuth 2.0 permet delegar autorització sense compartir la contrasenya.", [
    { h2: "Rols", p: "Resource owner: l'usuari. Client: l'aplicació. Authorization server: Supabase. Resource server: el servei que després controla les seves dades." },
    { h2: "Flux implementat", p: "Aquest projecte utilitza el servidor OAuth de Supabase i una pantalla de consentiment pròpia. El navegador inicia i segueix el flux, mentre les aprovacions gestionades passen per getAuthorizationDetails i approveAuthorization." },
    { h2: "Límit important", p: "Aprovar un scope no concedeix accés automàtic a les taules de Supabase. Les dades i les polítiques RLS del projecte fan els controls reals." },
  ]),
  enText("OAuth 2.0", "OAuth 2.0 delegates authorization without sharing a password.", [
    { h2: "Roles", p: "Resource owner: the user. Client: the application. Authorization server: Supabase. Resource server: the service that later controls its own data." },
    { h2: "Implemented flow", p: "This project uses the Supabase OAuth Server and a custom consent screen. The browser follows the flow, while managed approvals use getAuthorizationDetails and approveAuthorization." },
    { h2: "Important limit", p: "Approving a scope does not automatically grant table access in Supabase. The project's data policies and RLS enforce real access." },
  ])
);

add("openid-connect",
  caText("OpenID Connect", "OpenID Connect afegeix informació d'identitat sobre OAuth 2.0 quan està disponible al servidor configurat.", [
    { h2: "OAuth i identitat", p: "OAuth delega autorització. OpenID Connect defineix la identitat i les dades de claims. Aquest projecte mostra scopes OIDC rebuts pel consentiment real." },
    { h2: "Scopes identificats", p: "El consentiment interpreta openid, email, profile i phone quan apareixen a la sol·licitud. La disponibilitat real depèn de la configuració del Supabase OAuth Server." },
    { h2: "No assumis dades", warning: "No s'ha documentat cap claim públic fora dels identifiers i dels scopes que el codi mostra. No presentes com a garantits els camps que Supabase no hagi retornat." },
  ]),
  enText("OpenID Connect", "OpenID Connect adds identity information over OAuth 2.0 when enabled by the configured server.", [
    { h2: "OAuth and identity", p: "OAuth delegates authorization. OpenID Connect defines identity and claims. This project renders OIDC scopes returned by the real consent request." },
    { h2: "Known scopes", p: "The consent screen recognizes openid, email, profile, and phone when they occur in a request. Actual availability depends on Supabase OAuth Server configuration." },
    { h2: "Do not assume data", warning: "No public claims beyond the identifiers and scopes shown by the code are documented. Never claim fields were granted unless Supabase returned them." },
  ])
);

add("authorization-code",
  caText("Authorization Code Flow", "Flux basat en una sol·licitud temporal i una redirecció validada.", [
    { h2: "Procés", diagram: ["Client sol·licita", "Usuari autentica", "Usuari autoritza", "Supabase genera resultat", "Supabase redirigeix", "Client completa el procés"] },
    { h2: "En aquesta implementació", p: "La pàgina /oauth/consent recupera un authorization_id únic i demana els detalls. La decisió positiva passa per l'Edge Function perquè també registri internament el servei." },
    { h2: "PKCE i aplicacions públiques", p: "PKCE és una protecció necessària en la configuració d'aplicacions públiques quan és compatible i aplicada pel servidor OAuth. Aquest repositori no implementa la generació PKCE al navegador perquè Supabase tracta la sol·licitud i el consentiment." },
  ]),
  enText("Authorization Code Flow", "A flow based on a temporary request and a validated redirect.", [
    { h2: "Process", diagram: ["Client requests", "User authenticates", "User approves", "Supabase creates result", "Supabase redirects", "Client completes"] },
    { h2: "In this implementation", p: "The /oauth/consent page retrieves a single authorization_id and loads details. Positive decisions use the Edge Function because it also records the service internally." },
    { h2: "PKCE and public apps", p: "PKCE is required protection for compatible public application configuration. This repository does not generate PKCE in the browser because Supabase handles the pending request and consent flow." },
  ])
);

add("pkce",
  caText("PKCE", "Proof Key for Code Exchange protegeix els codis d'autorització en aplicacions públiques.", [
    { h2: "Concepte", p: "El client genera un verifier secret i envia un challenge derivat a l'autorització. Quan intercanvia el resultat, torna a presentar el verifier i el servidor comprova que coincideix." },
    { h2: "Casos del navegador", p: "Una aplicació web o mòbil pública ha de mantenir el verifier només a la sessió local prevista i mai exposar-lo a paràmetres compartits ni a logs." },
    { h2: "Estat real", p: "No existeix una implementació pròpia de PKCE al codi autenticador. La sol·licitud és gestionada pel servidor OAuth de Supabase i les APIs supabase-js." },
  ]),
  enText("PKCE", "Proof Key for Code Exchange protects authorization codes in public applications.", [
    { h2: "Concept", p: "The client creates a secret verifier and sends a derived challenge with authorization. At completion it presents the verifier again and the server verifies the match." },
    { h2: "Browser applications", p: "A public web or mobile application must keep the verifier only in the intended local session and never expose it in shared parameters or logs." },
    { h2: "Current status", p: "The authenticator does not implement a custom PKCE generator. Pending authorization is handled by the Supabase OAuth Server and supabase-js APIs." },
  ])
);

add("consentiment",
  caText("Pantalla de consentiment", "La decisió de l'usuari determina si la sol·licitud continua.", [
    { h2: "Informació que mostra", p: "Nom del client, identitat de l'usuari, adreça de retorn i descripcions dels scopes. Si no hi ha scopes, indica que no se n'ha sol·licitat cap." },
    { h2: "Autoritzar", p: "L'aplicació aprova l'autorització i, per als clients configurats, registra el marcador del servei. Supabase retorna redirect_url." },
    { h2: "Rebutjar", p: "Crida denyAuthorization i redirigeix segons la resposta de Supabase. No modifica la llista de serveis." },
    { h2: "Privacitat", p: "El text deixa clar que no es comparteixen contrasenyes i que els scopes d'identitat no donen accés directe a totes les dades." },
  ]),
  enText("Consent screen", "The user's decision determines whether the request continues.", [
    { h2: "Displayed information", p: "Client name, user identity, return address, and scope descriptions. If no scopes exist, it says that no identity permissions were requested." },
    { h2: "Approve", p: "The application approves authorization and, for configured clients, records a service marker. Supabase returns redirect_url." },
    { h2: "Deny", p: "The screen calls denyAuthorization and follows Supabase's redirect response. It does not modify the service list." },
    { h2: "Privacy", p: "The text states that passwords are not shared and that identity scopes do not grant direct access to every data source." },
  ])
);

add("scopes",
  caText("Scopes i permisos", "Els scopes expressen la informació o funcionalitat sol·licitada pel client.", [
    { h2: "Referència del consentiment", table: [
      ["Scope", "Significat real"],
      ["openid", "Identificador del compte per a OpenID Connect"],
      ["email", "Adreça electrònica i estat de verificació"],
      ["profile", "Informació bàsica del perfil"],
      ["phone", "Número de telèfon"],
    ] },
    { h2: "Com es demanen", p: "Els scopes provenen de la sol·licitud OAuth real. El codi mostra descripcions conegudes i conserva qualsevol identificador desconegut sense inventar-ne el significat." },
    { h2: "Mínim privilegi", p: "Una aplicació ha de sol·licitar només els scopes necessaris i explicar-ne la finalitat. Un scope desconegut no s'ha de considerar autoritzat ni disponible." },
  ]),
  enText("Scopes and permissions", "Scopes describe the information or functionality requested by the client.", [
    { h2: "Consent reference", table: [
      ["Scope", "Meaning in this app"],
      ["openid", "Account identifier for OpenID Connect"],
      ["email", "Email address and verification status"],
      ["profile", "Basic profile information"],
      ["phone", "Phone number"],
    ] },
    { h2: "How they are requested", p: "Scopes come from the real OAuth request. The code shows known descriptions and preserves unknown identifiers without inventing their meaning." },
    { h2: "Least privilege", p: "An application should request only necessary scopes and explain their purpose. An unknown scope must not be treated as authorized or available." },
  ])
);

add("tokens",
  caText("Tokens i gestió", "Els tokens s'utilitzen per representar una sessió, no substitueixen les dades del perfil.", [
    { h2: "Tipus utilitzats", p: "El client Supabase gestiona access tokens i refresh tokens de sessió. La documentació no en exposa valors reals ni els ha d'incloure a exemples copiables." },
    { h2: "Emmagatzematge", p: "El navegador manté una sessió persistent gràcies a persistSession i refresca el token automàticament amb autoRefreshToken." },
    { h2: "OAuth i revocació", p: "La revocació d'un servei crida auth.oauth.revokeGrant i invalida les sessions i refresh tokens OAuth d'aquell client. No elimina dades emmagatzemades al servei extern." },
  ]),
  enText("Tokens and management", "Tokens represent a session; they do not replace profile data.", [
    { h2: "Used types", p: "The Supabase client manages session access and refresh tokens. Documentation must never expose real values or include them in copyable examples." },
    { h2: "Storage", p: "The browser keeps a persistent session through persistSession and refreshes tokens automatically through autoRefreshToken." },
    { h2: "OAuth and revocation", p: "Revoking a service calls auth.oauth.revokeGrant and invalidates OAuth sessions and refresh tokens for that client. It does not delete data stored by the external service." },
  ])
);

add("sessions",
  caText("Sessions i finalització", "Una sessió és temporal i s'ha de validar abans d'accions privades.", [
    { h2: "Creació", p: "La sessió s'obté amb signInWithPassword i es conserva en el client segons la configuració." },
    { h2: "Tancament normal", p: "signOut finalitza la sessió local. La recuperació i el canvi de contrasenya també poden tancar la sessió després de completar-los." },
    { h2: "Finalització OAuth", p: "La revocació invalida les sessions i els refresh tokens del client específic. El fitxer revokeGrant és l'operació real; no es tracta com una eliminació de compte." },
  ]),
  enText("Sessions and sign-out", "A session is temporary and must be validated before private actions.", [
    { h2: "Creation", p: "Sessions come from signInWithPassword and are stored by the client according to configuration." },
    { h2: "Normal sign-out", p: "signOut ends the local session. Password recovery and password changes can also sign out after completion." },
    { h2: "OAuth sign-out", p: "Revocation invalidates sessions and refresh tokens for the specific client. revokeGrant is the real operation; it is not account deletion." },
  ])
);

add("revocacio",
  caText("Revocar autoritzacions", "L'usuari pot retirar l'accés dels serveis autoritzats des del perfil privat.", [
    { h2: "Serveis implementats", p: "El projecte reconeix els marcadors noteflow55 i estudipro. La configuració de cada client requereix el seu Client ID exacte en un secret de l'Edge Function." },
    { h2: "Procés", p: "La interfície demana confirmació i crida oauth-revoke-service. La funció valida el JWT, exclou sessions OAuth i crida auth.oauth.revokeGrant abans d'eliminar el marcador." },
    { h2: "Efectes", p: "S'invalida l'accés actiu del servei, però no s'esborren les dades que el servei ja hagi desat. Aquestes dades s'han d'eliminar des del servei." },
  ]),
  enText("Revoke authorizations", "Users can withdraw access for authorized services from the private account screen.", [
    { h2: "Implemented services", p: "The project recognizes noteflow55 and estudipro markers. Every client must have its exact Client ID configured in an Edge Function secret." },
    { h2: "Process", p: "The interface asks for confirmation and calls oauth-revoke-service. The function validates the JWT, rejects OAuth sessions, and calls auth.oauth.revokeGrant before removing the marker." },
    { h2: "Effects", p: "Active access for the service is invalidated, but data already stored by the service is not deleted. That data must be removed by the service itself." },
  ])
);

add("permisos",
  caText("Gestió dels permisos", "Els permisos concedits depenen de la sol·licitud i la decisió de l'usuari.", [
    { h2: "Abans de concedir", p: "Comprova la aplicació, la adreça de retorn i els scopes. Si una aplicació demana dades que no necessita, rebutja la sol·licitud." },
    { h2: "Després de concedir", p: "L'autorització es pot gestionar des de l'espai privat i revocar per servei quan el servei està configurat." },
  ]),
  enText("Permission management", "Granted permissions depend on the request and the user's decision.", [
    { h2: "Before approval", p: "Verify the application, redirect address, and scopes. If an app asks for unnecessary data, deny the request." },
    { h2: "After approval", p: "Authorization can be managed from the private account and revoked per service once that service is configured." },
  ])
);

add("autoritzacions",
  caText("Autoritzacions d'aplicacions", "Una autorització indica que una aplicació registrada pot completar el seu flux amb l'usuari.", [
    { h2: "Aplicacions actuals", p: "El repositori té configuració específica per a Noteflow55 i una ruta opcional per a EstudiPro. Un client desconegut no es registra ni es revoca." },
    { h2: "Dades associades", p: "L'identificador de servei s'afegeix a profiles.services després d'una aprovació verificada. Això és un registre operacional, no una còpia del perfil de l'aplicació." },
  ]),
  enText("Application authorizations", "Authorization means a registered application can complete its flow with the user.", [
    { h2: "Current applications", p: "The repository has specific configuration for Noteflow55 and an optional route for EstudiPro. An unknown client is neither recorded nor revoked." },
    { h2: "Associated data", p: "The service identifier is added to profiles.services after verified approval. This is an operational marker, not a copy of the application profile." },
  ])
);

add("privacitat",
  caText("Privacitat i dades personals", "Les dades del compte tenen un propietari i els permisos OAuth estan separats de l'accés RLS.", [
    { h2: "Dades del compte", p: "Nom, nom d'usuari, correu, data de naixement, gènere, telèfon, país i serveis autoritzats formen el perfil implementat." },
    { h2: "Minimització", p: "Una integració ha de demanar només els scopes necessaris i documentar el tractament extern. El codi no concedeix dades perquè el client les menci al seu nom." },
  ]),
  enText("Privacy and personal data", "Account data has an owner and OAuth permissions are separate from RLS access.", [
    { h2: "Account data", p: "Full name, username, email, birth date, gender, phone, country, and authorized services make up the implemented profile." },
    { h2: "Data minimization", p: "An integration should request only needed scopes and explain external processing. The code does not grant data merely because a client names it." },
  ])
);

add("seguretat-compte",
  caText("Seguretat del compte", "Bones pràctiques i proteccions implementades per al compte.", [
    { h2: "Contrasenya i verificació", p: "La contrasenya necessita força mínima i el correu ha d'estar verificat abans d'autenticar el client." },
    { h2: "Sessions i revocació", p: "Tanca sessió en dispositius compartits i revoca els serveis que ja no utilitzis." },
    { h2: "Proteccions sensibles", p: "No exposis secret keys al navegador. L'eliminació i les operacions OAuth sensibles depenen d'Edge Functions i secrets de Supabase." },
  ]),
  enText("Account security", "Best practices and protections implemented for the account.", [
    { h2: "Password and verification", p: "Passwords have a minimum strength and email must be verified before client authentication." },
    { h2: "Sessions and revocation", p: "Sign out on shared devices and revoke services you no longer use." },
    { h2: "Sensitive protections", p: "Never expose secret keys in the browser. Deletion and sensitive OAuth operations depend on Edge Functions and Supabase secrets." },
  ])
);

add("desenvolupadors",
  caText("Documentació per a desenvolupadors", "Requisits reals i responsabilitats per integrar una aplicació amb AuthIdenta.", [
    { h2: "Abans d'integrar", p: "Comprova que l'aplicació té un nom estable, un tipus definit i URLs de redirecció exactes. AuthIdenta no ofereix registre automàtic de clients." },
    { h2: "Integració disponible", p: "La configuració OAuth és gestionada pel Supabase OAuth Server i s'ha de completar amb el responsable del servei." },
  ]),
  enText("Developer documentation", "Real requirements and responsibilities for integrating an application with AuthIdenta.", [
    { h2: "Before integration", p: "Confirm that the app has a stable name, a defined type, and exact redirect URLs. AuthIdenta does not offer automatic client registration." },
    { h2: "Available integration", p: "OAuth configuration is managed by the Supabase OAuth Server and must be coordinated with the service owner." },
  ])
);

add("sollicitar-integracio",
  caText("Sol·licitar una integració", "Les noves integracions es coordinen mitjançant correu electrònic amb el responsable del servei.", [
    { h2: "Pas 1. Preparar el projecte", p: "Defineix el nom, la finalitat, les tecnologies, el tipus d'aplicació, l'estat de desenvolupament i com gestiona actualment els comptes." },
    { h2: "Pas 2. Enviar la sol·licitud", p: "Envia un correu a arnautm-dev@proton.me amb les dades següents." },
    { h2: "Plantilla", code: "javascript", codeText: "Assumpte: Sol·licitud d'integració amb AuthIdenta\n\nHola,\n\nNom del projecte:\nDescripció:\nObjectiu de la integració:\nTecnologies:\nTipus d’aplicació:\nEstat del desenvolupament:\nGestió actual de comptes:\nURLs de redirecció previstes:\nInformació de contacte:\n\nDisponibilitat per proporcionar més informació:\n" },
    { h2: "Pas 3. Revisió", p: "El responsable revisarà la proposta. No existeix aquí cap termini oficial ni aprovació automàtica." },
    { h2: "Pas 4. Configuració", p: "Si es considera compatible, caldrà configurar el client, les redireccions i els permisos necessaris. Les claus i els secrets no s'han de publicar." },
    { h2: "Pas 5 i 6. Implementació i posada en funcionament", p: "El desenvolupador integrarà el flux i realitzarà proves. La posada en funcionament i el manteniment es coordinaran amb el responsable." },
  ]),
  enText("Request an integration", "New integrations are coordinated by email with the service owner.", [
    { h2: "Step 1. Prepare the project", p: "Define the name, purpose, technologies, application type, development state, and current account management." },
    { h2: "Step 2. Send the request", p: "Email arnautm-dev@proton.me with the details below." },
    { h2: "Template", code: "text", codeText: "Subject: AuthIdenta integration request\n\nHello,\n\nProject name:\nDescription:\nIntegration objective:\nTechnologies:\nApplication type:\nDevelopment status:\nCurrent account management:\nPlanned redirect URLs:\nContact information:\n\nAvailability for further information:\n" },
    { h2: "Step 3. Review", p: "The owner will review the proposal. No official response time or automatic approval is defined." },
    { h2: "Step 4. Configuration", p: "If accepted, the client, redirect URLs, and needed permissions must be configured. Keys and secrets must not be published." },
    { h2: "Steps 5 and 6. Implementation and launch", p: "The developer integrates the flow and performs tests. Launch and maintenance are coordinated with the owner." },
  ])
);

add("primer-projecte",
  caText("Preparar un projecte", "Preparació tècnica abans d'aplicar el flux OAuth.", [
    { h2: "Requisits previs", p: "HTTPS per a producció, una ruta de callback exacta, gestió segura de sessió i errors sense informació sensible." },
    { h2: "Configuració de la sessió", p: "No s'han de desar la clau administrativa ni el service_role al frontend. La clau pública i l'URL són les úniques credencials de navegador previstes." },
  ]),
  enText("Prepare a project", "Technical preparation before applying the OAuth flow.", [
    { h2: "Prerequisites", p: "HTTPS in production, exact callback routes, secure session handling, and errors that avoid sensitive information." },
    { h2: "Session configuration", p: "Do not store the administrative key or service_role in the frontend. The public key and URL are the expected browser credentials." },
  ])
);

add("implementar-oauth",
  caText("Implementar OAuth", "Punts que una aplicació compatible ha de cobrir.", [
    { h2: "Preparació", p: "Confirma el Client ID, els Redirect URLs i els scopes permesos amb el responsable d'AuthIdenta." },
    { h2: "Navegació i retorn", p: "Inicia el flux amb la sol·licitud configurada pel OAuth Server i valida el resultat al callback. No confonis informació del fragment amb dades confirmades." },
    { h2: "Exemple conceptual", code: "javascript", codeText: "// Inicialització de Supabase al client\nconst { data, error } = await supabase.auth.oauth\n  .getAuthorizationDetails(authorizationId);\n\n// No comparteixis secrets ni service_role al navegador.\n// Continua només si data i redirect_uri són vàlids." },
  ]),
  enText("Implement OAuth", "Points a compatible application must cover.", [
    { h2: "Preparation", p: "Confirm the Client ID, Redirect URLs, and allowed scopes with the AuthIdenta owner." },
    { h2: "Navigation and return", p: "Start the flow through the OAuth Server configuration and validate the callback result. Do not treat fragment data as confirmed data." },
    { h2: "Conceptual example", code: "javascript", codeText: "// Supabase client initialization\nconst { data, error } = await supabase.auth.oauth\n  .getAuthorizationDetails(authorizationId);\n\n// Never share secrets or service_role in the browser.\n// Continue only if data and redirect_uri are valid." },
  ])
);

add("dades-usuari",
  caText("Accés a les dades d'usuari", "El perfil i les dades OAuth tenen nivells i proteccions diferents.", [
    { h2: "Perfil privat", p: "La taula profiles només permet lectura i modificació pròpia a sessions sense client_id OAuth." },
    { h2: "Dades visibles al consentiment", p: "La pantalla mostra el nom i el correu de la sessió i els scopes sol·licitats. No mostra tots els camps del perfil ni dades privades." },
  ]),
  enText("Access to user data", "Profile and OAuth data use different levels and protections.", [
    { h2: "Private profile", p: "The profiles table allows only the owner's read and update operations for sessions without an OAuth client_id." },
    { h2: "Data shown in consent", p: "The screen shows the session name and email and requested scopes. It does not show every profile field or private data." },
  ])
);

add("gestio-errors",
  caText("Gestió d'errors", "Els errors han de ser visibles i segurament tractats sense exposar detalls internals.", [
    { h2: "Errors del consentiment", p: "Validació d'authorization_id, sessió caducada, compte sense verificar, sol·licitud no encontrada i redirect_url absent." },
    { h2: "Gestió segura", p: "Mostra un missatge comprensible i no registres tokens, secrets ni resposta senceres. Conserva el missatge tècnic només si és necessari en eines de diagnòstic controlades." },
  ]),
  enText("Error handling", "Errors should be clear and safely handled without exposing internal details.", [
    { h2: "Consent errors", p: "Invalid authorization_id, expired session, unverified account, missing request, and absent redirect_url." },
    { h2: "Safe handling", p: "Show an understandable message and never log tokens, secrets, or complete responses. Keep technical detail only in controlled diagnostic tools." },
  ])
);

add("bones-practiques",
  caText("Bones pràctiques", "Responsabilitats que han d'aplicar AuthIdenta i les integracions.", [
    { h2: "Aplicacions", p: "Mínim privilegi, URLs exactes, HTTPS, validació del resultat i protecció davant XSS i CSRF." },
    { h2: "Sessions", p: "Persistència només quan sigui necessària, expiració clara i logout accessible." },
    { h2: "Manteniment", p: "Conservar el mapeig de clients en secrets, provar cada canvi i evitar dependències externes sense necessitat." },
  ]),
  enText("Best practices", "Responsibilities for AuthIdenta and integrated applications.", [
    { h2: "Applications", p: "Least privilege, exact URLs, HTTPS, result validation, and protection against XSS and CSRF." },
    { h2: "Sessions", p: "Persist only where needed, enforce clear expiration, and provide accessible sign-out." },
    { h2: "Maintenance", p: "Keep client mappings in secrets, test every change, and avoid unnecessary external dependencies." },
  ])
);

add("proves",
  caText("Proves i depuració", "Comprovacions funcionals i segures abans d'una posada en producció.", [
    { h2: "Compteurs", p: "Registre, correu verificat, inici de sessió, recuperació, canvi de contrasenya, modificació de perfil i eliminació." },
    { h2: "OAuth", p: "Autorització aprovada, autorització rebutjada, sol·licitud caducada, usuari no verificat, client desconegut i revocació." },
    { h2: "Seguretat", p: "Comprova que una sessió OAuth no pot accedir a get_email_by_username, al perfil normal ni eliminar el compte." },
  ]),
  enText("Testing and debugging", "Functional and security checks before production.", [
    { h2: "Accounts", p: "Registration, verified email, sign-in, recovery, password change, profile edit, and deletion." },
    { h2: "OAuth", p: "Approved authorization, denied authorization, expired request, unverified user, unknown client, and revocation." },
    { h2: "Security", p: "Verify OAuth sessions cannot call get_email_by_username, access normal profiles, or delete accounts." },
  ])
);

add("seguretat",
  caText("Seguretat general", "Proteccions implementades i responsabilitats dels clients.", [
    { h2: "Implementat", p: "RLS al perfil, verificació de correu, polítiques específiques contra sessions OAuth, validació d'Edge Functions i secrets administratius al servidor." },
    { h2: "Responsabilitat del client", p: "Protegir redireccions, no compartir tokens, validar l'estat de l'autorització i aplicar els seus controls XSS i CSRF." },
  ]),
  enText("General security", "Implemented protections and client responsibilities.", [
    { h2: "Implemented", p: "RLS for profiles, email verification, policies against OAuth sessions, Edge Function validation, and server-side administrative secrets." },
    { h2: "Client responsibility", p: "Protect redirects, never share tokens, validate authorization state, and implement XSS and CSRF controls." },
  ])
);

add("proteccio-dades",
  caText("Protecció de dades", "Com separa l'aplicació dades d'usuari i privilegis de backend.", [
    { h2: "Separació", p: "La clau pública és per al navegador. Service role i administració només existeixen als secrets i executables del servidor." },
    { h2: "RLS", p: "Les polítiques del perfil exigeixen la sessió pròpia i que JWT no contingui client_id." },
  ]),
  enText("Data protection", "How the application separates user data and backend privileges.", [
    { h2: "Separation", p: "The public key is for browsers. Service role and administrative privileges exist only in server secrets and functions." },
    { h2: "RLS", p: "Profile policies require the user's own session and a JWT without client_id." },
  ])
);

add("riscos-oauth",
  caText("Riscos d'integracions OAuth", "Un client ha de tractar les redireccions i els tokens amb cura.", [
    { h2: "Redirecció oberta", p: "No acceptis callbacks arbitraris ni registres no verificats. Les URL han de coincidir exactament." },
    { h2: "Filtració de tokens", p: "No els posis a logs, URL, HTML o repositoris." },
    { h2: "Consentiment enganyós", p: "Només demana els permisos necessaris i identifica correctament el nom i l'adreça de l'aplicació." },
  ]),
  enText("OAuth integration risks", "A client must handle redirects and tokens carefully.", [
    { h2: "Open redirect", p: "Do not accept arbitrary callbacks or unverified registrations. URLs must match exactly." },
    { h2: "Token leakage", p: "Never place tokens in logs, URLs, HTML, or repositories." },
    { h2: "Misleading consent", p: "Only request necessary permissions and accurately identify the app name and address." },
  ])
);

add("faq",
  caText("Preguntes freqüents", "Respostes breus però basades en el comportament real.", [
    { h2: "Puc iniciar sessió sense verificar el correu?", p: "No. Aquesta interfície comprova email_confirmed_at i tanca la sessió si no està verificat." },
    { h2: "Un service revocat elimina les meves dades del servei?", p: "No. Retira l'accés i els tokens OAuth; les dades que l'aplicació ja hagi desat s'han d'eliminar des d'aquesta aplicació." },
    { h2: "Un scope dona accés a totes les taules?", p: "No. El scope i les polítiques RLS són mecanismes separats." },
  ]),
  enText("Frequently asked questions", "Short answers based on real behavior.", [
    { h2: "Can I sign in without email verification?", p: "No. The interface checks email_confirmed_at and signs out if the email is unverified." },
    { h2: "Does revoked service access delete data stored there?", p: "No. It removes access and OAuth tokens; data already stored by the app must be deleted in that app." },
    { h2: "Does a scope grant access to every table?", p: "No. Scopes and RLS policies are separate mechanisms." },
  ])
);

add("problemes-frequents",
  caText("Problemes freqüents", "Com diagnosticar els casos més comuns.", [
    { h2: "Falta authorization_id", p: "Comprova que el navegador s'ha enviat amb el paràmetre correctament i sense duplicar-lo." },
    { h2: "La sol·licitud ha caducat", p: "Inicia el procés des de l'aplicació i torna al consentiment amb una sol·licitud nova." },
    { h2: "No puc eliminar el compte", p: "Comprova que delete-account està desplegada i que els secrets administratius estan disponibles al runtime." },
  ]),
  enText("Common problems", "How to diagnose the most common cases.", [
    { h2: "authorization_id is missing", p: "Check that the browser was sent the parameter correctly and not duplicated." },
    { h2: "Request expired", p: "Start the process again from the application and return with a new request." },
    { h2: "Cannot delete account", p: "Verify delete-account is deployed and administrative secrets are available at runtime." },
  ])
);

add("glossari",
  caText("Glossari", "Termes utilitzats a la documentació.", [
    { h2: "Termes principals", table: [
      ["Terme", "Definició"],
      ["Compte", "Registre persistent de l'usuari"],
      ["Sessió", "Autenticació activa i renovable"],
      ["OAuth 2.0", "Protocol de delegació d'autorització"],
      ["OpenID Connect", "Capa d'identitat basada en OAuth"],
      ["Scope", "Permís o conjunt d'informació sol·licitat"],
      ["PKCE", "Protecció per a codis d'autorització en clients públics"],
      ["RLS", "Row Level Security per limitar accés a dades"],
      ["Refresh token", "Token que permet renovar una sessió"],
    ] },
  ]),
  enText("Glossary", "Terms used throughout the documentation.", [
    { h2: "Main terms", table: [
      ["Term", "Definition"],
      ["Account", "Persistent user record"],
      ["Session", "Active renewable authentication"],
      ["OAuth 2.0", "Authorization delegation protocol"],
      ["OpenID Connect", "Identity layer based on OAuth"],
      ["Scope", "Requested permission or information set"],
      ["PKCE", "Protection for authorization codes in public clients"],
      ["RLS", "Row Level Security for limiting data access"],
      ["Refresh token", "Token used to renew a session"],
    ] },
  ])
);

add("canvis",
  caText("Canvis i actualitzacions", "Com consultar evolucions sense confondre funcionalitat real i planificació.", [
    { h2: "Criteri", p: "Les pàgines només han de descriure el que apareix al repositori i a la configuració desplegada." },
    { h2: "Novetats pendents", p: "Si una característica existeix només com a idea o no està configurada, s'ha d'etiquetar clarament com a no disponible." },
  ]),
  enText("Changes and updates", "How to review evolution without confusing real functionality with plans.", [
    { h2: "Rule", p: "Pages should only describe what appears in the repository and deployed configuration." },
    { h2: "Pending features", p: "If a feature exists only as an idea or is not configured, label it clearly as unavailable." },
  ])
);

add("contacte",
  caText("Contacte i suport", "Les sol·licituds de desenvolupadors i integracions es gestionen per correu.", [
    { h2: "Correu", p: "Escriu a arnautm-dev@proton.me." },
    { h2: "Inclou", p: "Nom del projecte, finalitat, tipus d'aplicació, tecnologia, estat i URLs de redirecció previstes. No incloguis secrets ni claus." },
  ]),
  enText("Contact and support", "Developer and integration requests are handled by email.", [
    { h2: "Email", p: "Write to arnautm-dev@proton.me." },
    { h2: "Include", p: "Project name, purpose, app type, technology, status, and planned redirect URLs. Never include secrets or keys." },
  ])
);

add("avantatges",
  caText("Avantatges i casos d'ús", "Quan té sentit centralitzar la identitat i quines responsabilitats conserva cada participant.", [
    {h2:"Per als usuaris", p:"Un compte verificat permet reutilitzar la identitat i les dades bàsiques del perfil entre aplicacions compatibles. El registre de serveis autoritzats i la revocació ofereixen control sobre quines aplicacions tenen un accés actiu."},
    {h2:"Per als desenvolupadors", p:"Una aplicació pot delegar autenticació i verificació de correu a AuthIdenta. Això evita implementar i emmagatzemar contrasenyes pròpies, però no elimina la necessitat de protegir el servei propi i validar la sessió."},
    {h2:"Casos d'ús realistes", p:"Inici de sessió únic entre serveis registrats, recuperació centralitzada de contrasenya i una sola pantalla de consentiment abans d'autoritzar un nou client."},
    {h2:"Límits", warning:"AuthIdenta no crea ni gestiona les dades privades que una aplicació guardi per sí sola. Tampoc concedeix accés a una base de dades per l'ús del scope; RLS i autorització del recurs decideixen l'accés real."},
  ]),
  enText("Benefits and use cases", "When centralized identity makes sense and which responsibilities remain with each participant.", [
    {h2:"For users", p:"A verified account lets users reuse identity and basic profile data across compatible applications. Authorized-service tracking and revocation show which applications retain active access."},
    {h2:"For developers", p:"An application can delegate authentication and email verification to AuthIdenta. It avoids implementing and storing its own passwords, but does not remove the need to protect the application and validate sessions."},
    {h2:"Realistic use cases", p:"Single sign-on between registered services, centralized password recovery, and one consent screen before authorizing a new client."},
    {h2:"Limits", warning:"AuthIdenta does not create or manage private data stored independently by an application. It also does not grant database access merely through a scope; RLS and resource authorization decide real access."},
  ])
);

add("flux-autorizacio",
  caText("Flux d'autorització", "La sol·licitud, el consentiment i el retorn formen un únic procés temporal.", [
    {h2:"Participants", p:"Participant principal és el resource owner: l'usuari. El client sol·licita autorització. L'authorization server de Supabase valida i completa la sol·licitud. El servei destinatari queda responsable de les seves dades i permisos."},
    {h2:"Abans de redirigir", p:"El client ha de tenir el client OAuth registrat i una Redirect URI exacta. L'identificador authorization_id ha d'arribar al consentiment una sola vegada."},
    {h2:"Interrupcions", p:"La sol·licitud pot faltar, ser duplicada, caducar o no pertànyer a la sessió. El projecte mostra un error i no aprova automàticament."},
    {h2:"Després de la decisió", p:"L'aprovació passa per l'Edge Function i pot registrar el servei; la denegació crida denyAuthorization. Supabase proporciona redirect_url i el navegador retorna al client."},
  ]),
  enText("Authorization flow", "The request, consent, and return form one temporary process.", [
    {h2:"Participants", p:"The main participant is the resource owner: the user. The client requests authorization. Supabase's authorization server validates and completes the request. The destination service remains responsible for its data and permissions."},
    {h2:"Before redirecting", p:"The client must be registered as an OAuth client with an exact Redirect URI. The authorization_id must reach consent exactly once."},
    {h2:"Interruptions", p:"The request may be missing, duplicated, expired, or mismatched. The project shows an error and never approves automatically."},
    {h2:"After the decision", p:"Approval uses the Edge Function and may record the service; denial calls denyAuthorization. Supabase provides redirect_url and the browser returns to the client."},
  ])
);

add("callbacks",
  caText("Redireccions i callbacks", "Una redirecció és el retorn autoritzat d'una sol·licitud OAuth.", [
    {h2:"Validació", p:"El client registra Redirect URLs exactes al Supabase OAuth Server. L'aplicació mostra l'adreça rebuda i rebutja una sol·licitud si redirect_uri no és un valor vàlid."},
    {h2:"Parameter authorization_id", p:"Aquest identificador no és un token d'accés. Identifica la sol·licitud pendent i es conserva a l'URL mentre l'usuari registra un compte, verifica el correu o inicia sessió."},
    {h2:"Seguretat", p:"No afegeixis redireccions obertes ni proporciones redirect_uri arbitrari. No emmagatzemis tokens a l'URL, ni els incloguis a logs o analítica."},
  ]),
  enText("Redirects and callbacks", "A redirect is the authorized return path of an OAuth request.", [
    {h2:"Validation", p:"The client registers exact Redirect URLs in the Supabase OAuth Server. The app displays the received address and rejects a request if redirect_uri is not valid."},
    {h2:"authorization_id parameter", p:"This identifier is not an access token. It identifies the pending request and is preserved in the URL while the user registers, verifies email, or signs in."},
    {h2:"Security", p:"Do not add open redirects or accept arbitrary redirect_uri values. Never store tokens in URLs or include them in logs or analytics."},
  ])
);

add("flux-integracio",
  caText("Flux complet d'una integració", "Procés tècnic des de la sol·licitud inicial fins a la posada en funcionament.", [
    {h2:"1. Definició", p:"El responsable i el desenvolupador defineixen el tipus d'aplicació, les dades necessàries i les URL exactes."},
    {h2:"2. Configuració", p:"El client s'activa al Supabase OAuth Server i es valida la seva configuració per separat. Els secrets i IDs administratius es mantenen fora del frontend."},
    {h2:"3. Implementació", p:"L'aplicació inicia l'autorització, gestiona el login i el consentiment i valida el retorn."},
    {h2:"4. Proves", p:"S'ha de provar aprovació, denegació, caducitat, usuari sense verificar, revocació i sessió OAuth inesperada."},
    {h2:"5. Producció", p:"S'activen les adreces públiques i es manté el procés de revocació i actualització. El responsable coordina qualsevol canvi de client."},
  ]),
  enText("Complete integration flow", "Technical process from the initial request through launch.", [
    {h2:"1. Definition", p:"The owner and developer define the application type, required data, and exact URLs."},
    {h2:"2. Configuration", p:"The client is enabled in the Supabase OAuth Server and validated separately. Secrets and administrative IDs stay outside the frontend."},
    {h2:"3. Implementation", p:"The application starts authorization, handles sign-in and consent, and validates the return."},
    {h2:"4. Testing", p:"Test approval, denial, expiration, unverified users, revocation, and unexpected OAuth sessions."},
    {h2:"5. Production", p:"Public addresses are enabled and revocation/update procedures remain active. The owner coordinates any client change."},
  ])
);

add("compatibilitat",
  caText("Compatibilitat i requisits", "La compatibilitat actual depèn del navegador, Supabase i les configuracions desplegades.", [
    {h2:"Tecnologies comprovades", p:"HTML, CSS i JavaScript amb mòduls ES. Supabase s'importa des d'esm.sh i necessita allotjament HTTP perquè els mòduls funcionin correctament."},
    {h2:"Frameworks i mòbil", p:"La integració no exigeix un framework concret. Aquest repositori no proporciona SDK oficial ni una guia mòbil implementada. Una app mòbil només es pot integrar després que el responsable validi el tipus de client i els callbacks."},
    {h2:"Requisits de desplegament", p:"Netlify ha de servir index.html per a /oauth/consent i /docs. La configuració pública Supabase i les Edge Functions han d'estar disponibles."},
  ]),
  enText("Compatibility and requirements", "Current compatibility depends on the browser, Supabase, and deployed configuration.", [
    {h2:"Verified technologies", p:"HTML, CSS, and JavaScript with ES modules. Supabase is imported from esm.sh and the modules require HTTP hosting."},
    {h2:"Frameworks and mobile", p:"No specific framework is required. This repository provides no official SDK or implemented mobile guide. Mobile integration is possible only after the owner validates the client type and callbacks."},
    {h2:"Deployment requirements", p:"Netlify must serve index.html for /oauth/consent and /docs. Public Supabase configuration and Edge Functions must be available."},
  ])
);

add("referencia",
  caText("Referència tècnica", "Consulta només els punts implementats al repositori i al servidor Supabase configurat.", [
    {h2:"Què inclou", p:"Referència de perfil, scopes reconeguts, Edge Functions, taula profiles i errors visibles del consentiment."},
    {h2:"Què no inclou", warning:"No hi ha una API REST pública descrita al frontend. No s'han d'inventar endpoints de dades que no existeixin al codi."},
  ]),
  enText("Technical reference", "Consult only points implemented in the repository and configured Supabase server.", [
    {h2:"Scope", p:"Profile reference, recognized scopes, Edge Functions, profiles table, and visible consent errors."},
    {h2:"Not included", warning:"There is no public REST API described by the frontend. Do not invent data endpoints absent from the code."},
  ])
);

add("endpoints",
  caText("Endpoints implementats", "Punts d'entrada públics i Edge Functions utilitzats per aquesta aplicació.", [
    {h2:"Navegació", table:[["Ruta","Finalitat"],["/","Aplicació i pantalles d'autenticació"],["/oauth/consent","Pantalla OAuth de consentiment"],["/docs","Portal de documentació"]]},
    {h2:"Edge Functions", table:[["Nom","Finalitat"],["delete-account","Eliminar el compte autenticat"],["oauth-consent-approve","Validar i aprovar una sol·licitud configurada"],["oauth-revoke-service","Revocar un servei OAuth autoritzat"]]},
    {h2:"No publiques URL sensibles", p:"Les URL tècniques internes i els secrets no formen part d'aquesta referència pública."},
  ]),
  enText("Implemented endpoints", "Public entry points and Edge Functions used by this application.", [
    {h2:"Navigation", table:[["Route","Purpose"],["/","Application and authentication screens"],["/oauth/consent","OAuth consent screen"],["/docs","Documentation portal"]]},
    {h2:"Edge Functions", table:[["Name","Purpose"],["delete-account","Delete the authenticated account"],["oauth-consent-approve","Validate and approve a configured request"],["oauth-revoke-service","Revoke an authorized OAuth service"]]},
    {h2:"Do not publish sensitive URLs", p:"Internal technical URLs and secrets are not part of this public reference."},
  ])
);

add("parametres",
  caText("Paràmetres i camps", "Camps utilitzats en formularis, perfil i sol·licituds OAuth.", [
    {h2:"Registre", table:[["Camp","Validació"],["fullName","1–120 caràcters, sense espais repetits"],["username","3–30; lletres, números, punts i guions baixos"],["email","Adreça vàlida"],["birthDate","Data no posterior a avui"],["gender","Un dels quatre valors del sistema"],["phone","Opcional, màxim 30 caràcters"],["country","1–80 caràcters"],["password","Mínim 8 caràcters, majúscula, minúscula i número"]]},
    {h2:"OAuth", p:"authorization_id identifica la sol·licitud pendent. authorization_id, refresh_token i service són els valors que consumeixen les funcions implementades quan correspon."},
  ]),
  enText("Parameters and fields", "Fields used in forms, profiles, and OAuth requests.", [
    {h2:"Registration", table:[["Field","Validation"],["fullName","1–120 characters, repeated whitespace removed"],["username","3–30; letters, digits, dots, underscores"],["email","Valid address"],["birthDate","No later than today"],["gender","One of the system's four values"],["phone","Optional, maximum 30 characters"],["country","1–80 characters"],["password","At least 8 characters, uppercase, lowercase, and digit"]]},
    {h2:"OAuth", p:"authorization_id identifies the pending request. authorization_id, refresh_token, and service are values consumed by implemented functions where relevant."},
  ])
);

add("respostes",
  caText("Respostes del sistema", "Resposta visible i estructures que utilitzen les operacions realment implementades.", [
    {h2:"Consentiment", p:"approveAuthorization i denyAuthorization poden tornar redirect_url. La pantalla redirigeix només si el valor és una cadena no buida."},
    {h2:"Edge Functions", p:"L'aprovació torna redirect_url després de registrar el servei. La revocació torna revoked i service; l'eliminació torna deleted."},
    {h2:"Missatges d'error", p:"Les funcions poden respondre HTTP 400, 401, 403, 500, 502 o 503 segons el cas i inclouen un camp error. La interfície ha de mostrar informació comprensible sense revelar tokens."},
  ]),
  enText("System responses", "Visible responses and structures used by implemented operations.", [
    {h2:"Consent", p:"approveAuthorization and denyAuthorization can return redirect_url. The screen redirects only if the value is a non-empty string."},
    {h2:"Edge Functions", p:"Approval returns redirect_url after recording the service. Revocation returns revoked and service; deletion returns deleted."},
    {h2:"Error messages", p:"Functions may return HTTP 400, 401, 403, 500, 502, or 503 and include an error field. The interface should show understandable information without revealing tokens."},
  ])
);

add("codis-error",
  caText("Codis d'error", "Principals estats que pot trobar una integració.", [
    {h2:"HTTP i significat", table:[["Codi","Possibilitat"],["400","Sol·licitud absent, mal formada o caducada"],["401","Sessió absent o no autentificada"],["403","Sessió OAuth o client no autoritzat"],["500","Configuració o registre intern incorrecte"],["502","Supabase no va proporcionar una resposta vàlida"],["503","Servei OAuth no configurat"]]},
    {h2:"Codis de frontend", p:"EMAIL_NOT_CONFIRMED impedeix iniciar sessió sense verificació. Les validacions poden presentar també noms d'usuari i contrasenya incorrectes sense diferenciar comptes per recuperar."},
  ]),
  enText("Error codes", "Main states an integration may encounter.", [
    {h2:"HTTP and meaning", table:[["Code","Possibility"],["400","Request missing, malformed, or expired"],["401","Missing or unauthenticated session"],["403","OAuth session or unauthorized client"],["500","Incorrect configuration or internal recording"],["502","Supabase did not provide a valid response"],["503","OAuth service not configured"]]},
    {h2:"Frontend codes", p:"EMAIL_NOT_CONFIRMED prevents sign-in without verification. Validation also reports invalid usernames and passwords while recovery responses remain non-revealing."},
  ])
);

add("scopes-disponibles",
  caText("Referència dels scopes disponibles", "Scopes reconeguts per la pantalla actual. La disponibilitat efectiva depèn de la sol·licitud i Supabase.", [
    {h2:"openid", p:"Identificador del compte per a OpenID Connect."},
    {h2:"email", p:"Adreça electrònica i estat de verificació."},
    {h2:"profile", p:"Informació bàsica del perfil."},
    {h2:"phone", p:"Número de telèfon opcional del perfil."},
    {h2:"Scopes desconeguts", warning:"Si el servidor envia un identificador no reconegut, la pantalla el mostra sense traducció o garantia. No el tractis com si concedís dades desconegudes."},
  ]),
  enText("Available scopes reference", "Scopes recognized by the current screen. Effective availability depends on the request and Supabase.", [
    {h2:"openid", p:"Account identifier for OpenID Connect."},
    {h2:"email", p:"Email address and verification status."},
    {h2:"profile", p:"Basic profile information."},
    {h2:"phone", p:"Optional profile phone number."},
    {h2:"Unknown scopes", warning:"If the server sends an unrecognized identifier, the screen displays it without translation or guarantee. Do not treat it as granting unknown data."},
  ])
);

add("dades-perfil",
  caText("Camps del perfil d'usuari", "La taula pública profiles conté els camps següents.", [
    {h2:"Identitat", p:"id vinculat a auth.users; full_name; username."},
    {h2:"Dades personals", p:"birth_date; gender; phone; country."},
    {h2:"Autoritzacions i dates", p:"services és un array amb marcadors noteflow55 o estudipro. created_at i updated_at indiquen l'estat temporal."},
    {h2:"Restriccions", p:"username és únic sense distinció de majúscules. birth_date no pot ser futura. gender i country tenen restriccions definides a schema.sql."},
  ]),
  enText("User profile fields", "The public profiles table contains the following fields.", [
    {h2:"Identity", p:"id linked to auth.users; full_name; username."},
    {h2:"Personal data", p:"birth_date; gender; phone; country."},
    {h2:"Authorizations and dates", p:"services is an array containing noteflow55 or estudipro markers. created_at and updated_at record timestamps."},
    {h2:"Constraints", p:"Username is case-insensitively unique. birth_date cannot be in the future. Gender and country have constraints defined in schema.sql."},
  ])
);

add("proteccio-tokens",
  caText("Protecció dels tokens", "Les sessions i els refresh tokens han de romandre en llocs controlats.", [
    {h2:"Després d'autenticar", p:"Mantén els tokens al client Supabase i no els copiïs a l'HTML ni a paràmetres. Configura persistSession i autoRefreshToken segons la necessitat real."},
    {h2:"Si es filtren", p:"Tanca la sessió, sol·licita noves credencials i revoca els grans OAuth corresponents. Evita incloure informació tècnica en missatges visibles."},
  ]),
  enText("Token protection", "Sessions and refresh tokens must remain in controlled locations.", [
    {h2:"After authentication", p:"Keep tokens in the Supabase client and do not copy them into HTML or parameters. Configure persistSession and autoRefreshToken according to real needs."},
    {h2:"If exposed", p:"End the session, require new credentials, and revoke corresponding OAuth grants. Avoid technical details in public messages."},
  ])
);

add("privacitat-desenvolupadors",
  caText("Responsabilitats dels desenvolupadors", "Una integració és responsable de les dades que rep i gestiona.", [
    {h2:"Minimització", p:"Demana només scopes necessaris i guarda només el que l'aplicació pugui explicar i protegir."},
    {h2:"Seguretat", p:"No registris secrets, no distribueixis service_role i no tractis el callback com si ja validés l'identitat."},
    {h2:"Revocació", p:"Respecta una retirada d'accés i permeti eliminar les dades pròpies que el servei hagi conservat."},
  ]),
  enText("Developer responsibilities", "An integration is responsible for data it receives and processes.", [
    {h2:"Minimize", p:"Request only necessary scopes and store only what the app can explain and protect."},
    {h2:"Security", p:"Never log secrets, distribute service_role, or treat the callback itself as identity validation."},
    {h2:"Revocation", p:"Respect withdrawn access and provide a way to remove the app's own stored data."},
  ])
);

add("gestio-permisos",
  caText("Principis de gestió de permisos", "Els permisos han de ser comprensibles, limitats i revocables.", [
    {h2:"Mínim privilegi", p:"Sol·licita només els scopes necessaris i separa els permisos del backend dels permisos del navegador."},
    {h2:"Consentiment explícit", p:"Explica amb claredat què vol fer l'aplicació i permet rebutjar-la sense afectar la sessió d'AuthIdenta."},
    {h2:"Retirada", p:"La revocació ha de desactivar el grant i les sessions actives del client, sense fer desaparèixer les dades d'altres usos."},
  ]),
  enText("Permission management principles", "Permissions must be understandable, limited, and revocable.", [
    {h2:"Least privilege", p:"Request only necessary scopes and separate backend permissions from browser permissions."},
    {h2:"Explicit consent", p:"Clearly explain what the app wants and let the user deny without affecting the AuthIdenta session."},
    {h2:"Withdrawal", p:"Revocation should disable the grant and active client sessions without deleting unrelated data."},
  ])
);

let language = localStorage.getItem("authidenta-docs-lang") === "en" ? "en" : "ca";
const ui = language === "en" ? en : ca;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function currentSlug() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/docs") return "";
  const match = path.match(/^\/docs\/([^/?#]+)$/);
  return match ? decodeURIComponent(match[1]) : "";
}

function pageExists(slug) {
  return Boolean(pageData[slug]);
}

function pageUrl(slug) {
  return slug ? `/docs/${slug}` : "/docs";
}

function renderNavigation() {
  const groups = language === "en" ? navEN : navCA;
  const slug = currentSlug();
  const container = document.getElementById("docs-navigation");
  container.replaceChildren();

  groups.forEach(([title, links]) => {
    const details = document.createElement("details");
    details.className = "docs-nav-section";
    const summary = document.createElement("summary");
    summary.textContent = title;
    details.append(summary);
    const hasActivePage = links.some(([linkSlug]) => linkSlug === slug);
    details.open = hasActivePage || (slug === "" && title === (language === "en" ? "Introduction" : "Introducció"));
    links.forEach(([linkSlug, label]) => {
      const link = document.createElement("a");
      link.href = pageUrl(linkSlug);
      link.textContent = label;
      if (linkSlug === slug) link.setAttribute("aria-current", "page");
      details.append(link);
    });
    container.append(details);
  });
}

function renderSection(section, index) {
  if (section.links) {
    const items = section.links.map(([slug, label]) =>
      `<li><a href="${pageUrl(slug)}">${escapeHtml(label)}</a></li>`
    ).join("");
    return `<h2 id="section-${index}">${escapeHtml(section.h2)}</h2><ul>${items}</ul>`;
  }
  if (section.diagram) {
    const steps = section.diagram.map((step) =>
      `<div class="docs-diagram__step"><strong>${escapeHtml(step)}</strong></div>`
    ).join("");
    return `<h2 id="section-${index}">${escapeHtml(section.h2)}</h2><div class="docs-diagram">${steps}</div>`;
  }
  if (section.table) {
    const rows = section.table.map((row, rowIndex) => {
      const tag = rowIndex === 0 ? "th" : "td";
      return `<tr>${row.map((cell) => `<${tag}>${escapeHtml(cell)}</${tag}>`).join("")}</tr>`;
    }).join("");
    const header = section.table[0].length;
    return `<h2 id="section-${index}">${escapeHtml(section.h2)}</h2><div class="docs-table-wrap"><table class="docs-table">${rows}</table></div>`;
  }
  if (section.code) {
    const code = escapeHtml(section.codeText);
    return `<h2 id="section-${index}">${escapeHtml(section.h2)}</h2><div class="docs-code"><div class="docs-code__head"><span>${escapeHtml(section.code)}</span><button type="button" data-copy-code>${escapeHtml(ui.copy)}</button></div><pre><code>${code}</code></pre></div>`;
  }
  if (section.warning) {
    return `<h2 id="section-${index}">${escapeHtml(section.h2)}</h2><div class="docs-callout docs-callout--warning"><strong>${escapeHtml(section.warning)}</strong></div>`;
  }
  return `<h2 id="section-${index}">${escapeHtml(section.h2)}</h2><p>${escapeHtml(section.p)}</p>`;
}

function renderPage() {
  const slug = currentSlug();
  const safeSlug = pageExists(slug) ? slug : "";
  const page = pageData[safeSlug][language];
  document.documentElement.lang = language;
  document.title = `${page.title} — AuthIdenta`;

  const article = document.getElementById("docs-article");
  article.innerHTML = `<h1>${escapeHtml(page.title)}</h1><p class="docs-intro">${escapeHtml(page.intro)}</p>` +
    page.sections.map(renderSection).join("");

  const toc = document.getElementById("docs-toc");
  const headings = [...article.querySelectorAll("h2")];
  toc.innerHTML = `<strong>${escapeHtml(ui.onPage)}</strong>` +
    headings.map((heading) => `<a href="#${heading.id}" data-toc-link>${escapeHtml(heading.textContent)}</a>`).join("");

  renderNavigation();
  renderPageNavigation();
  bindCopyButtons();
  setupTocHighlight();
  setupHashScroll();
}

function flatPages() {
  const groups = language === "en" ? navEN : navCA;
  return groups.flatMap(([, links]) => links);
}

function renderPageNavigation() {
  const pages = flatPages();
  const slug = currentSlug();
  const index = pages.findIndex(([linkSlug]) => linkSlug === slug);
  const container = document.getElementById("docs-page-nav");
  const previous = index > 0 ? pages[index - 1] : null;
  const next = index >= 0 && index < pages.length - 1 ? pages[index + 1] : null;
  container.innerHTML = [
    previous ? `<a href="${pageUrl(previous[0])}"><span>${escapeHtml(ui.previous)}</span>${escapeHtml(previous[1])}</a>` : "<span></span>",
    next ? `<a href="${pageUrl(next[0])}"><span>${escapeHtml(ui.next)}</span>${escapeHtml(next[1])}</a>` : "<span></span>",
  ].join("");
}

function bindCopyButtons() {
  document.querySelectorAll("[data-copy-code]").forEach((button) => {
    button.addEventListener("click", async () => {
      const code = button.closest(".docs-code").querySelector("code").textContent;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = ui.copied;
        setTimeout(() => { button.textContent = ui.copy; }, 1400);
      } catch {
        button.textContent = ui.copy;
      }
    });
  });
}

function setupTocHighlight() {
  const links = [...document.querySelectorAll("[data-toc-link]")];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: "-90px 0px -70% 0px" });
  document.querySelectorAll(".docs-article h2").forEach((heading) => observer.observe(heading));
}

function setupHashScroll() {
  const hash = window.location.hash;
  if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView());
}

function setupSearch() {
  const input = document.getElementById("docs-search-input");
  const results = document.getElementById("docs-search-results");
  input.placeholder = ui.search;
  input.setAttribute("aria-label", ui.searchLabel);

  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase(language === "ca" ? "ca-ES" : "en-US");
    if (!query) {
      results.hidden = true;
      results.replaceChildren();
      return;
    }
    const matches = [];
    Object.entries(pageData).forEach(([slug, versions]) => {
      const page = versions[language];
      const text = [page.title, page.intro, ...page.sections.flatMap((section) =>
        [section.h2, section.p, section.codeText,
          ...(section.table?.flat() || []),
          ...(section.links?.flat() || [])]
      )].join(" ").toLocaleLowerCase(language === "ca" ? "ca-ES" : "en-US");
      if (text.includes(query)) {
        const snippetSource = [page.intro, page.sections.find((section) => section.p)?.p].find(Boolean) || page.title;
        matches.push({ slug, title: page.title, snippet: snippetSource.slice(0, 120) });
      }
    });
    results.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement("span");
      empty.className = "docs-search__result";
      empty.textContent = ui.noResults;
      results.append(empty);
    } else {
      matches.slice(0, 12).forEach((match) => {
        const link = document.createElement("a");
        link.className = "docs-search__result";
        link.href = pageUrl(match.slug);
        link.innerHTML = `<strong>${escapeHtml(match.title)}</strong><span>${escapeHtml(match.snippet)}</span>`;
        results.append(link);
      });
    }
    results.hidden = false;
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".docs-search")) results.hidden = true;
  });
  document.getElementById("docs-search").addEventListener("submit", (event) => event.preventDefault());
}

function setupLanguage() {
  const button = document.getElementById("docs-language");
  button.textContent = language === "ca" ? "EN" : "CA";
  button.setAttribute("aria-label", ui.switchTo);
  button.addEventListener("click", () => {
    language = language === "ca" ? "en" : "ca";
    localStorage.setItem("authidenta-docs-lang", language);
    window.location.reload();
  });
}

function setupMobileMenu() {
  const button = document.getElementById("docs-menu-button");
  const sidebar = document.getElementById("docs-sidebar");
  button.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
  sidebar.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      sidebar.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupSearch();
  setupLanguage();
  setupMobileMenu();
  renderPage();
});
