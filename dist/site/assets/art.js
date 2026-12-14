/* Ilustraciones SVG en línea (no dependen de imágenes externas) */
window.ART = (function(){
  const F = 'font-family="Roboto,Segoe UI,Arial,sans-serif"';
  const S = '#2e3340', O = '#e07a2c', G = '#566074', L = '#f4f1ec';
  const box = (x,y,w,h,t,fill,col='#fff',fs=14,sub='')=>
    `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}"/>
    <text x="${x+w/2}" y="${y+h/2+(sub?-4:5)}" text-anchor="middle" fill="${col}" font-size="${fs}" font-weight="600" ${F}>${t}</text>
    ${sub?`<text x="${x+w/2}" y="${y+h/2+14}" text-anchor="middle" fill="${col}" opacity=".85" font-size="11" ${F}>${sub}</text>`:''}</g>`;
  const arrow = (x1,y1,x2,y2,c='#5b6678')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5" marker-end="url(#ah)"/>`;
  const defs = `<defs><marker id="ah" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L10,4 L0,8 z" fill="#5b6678"/></marker></defs>`;
  const svg = (w,h,inner)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${defs}${inner}</svg>`;
  const txt = (x,y,t,fs=12,fill='#1f232c',w=400,anchor='start')=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" ${F}>${t}</text>`;

  /* Página web: partes de un artículo publicado */
  const webarticle = () => svg(620,420,`
    <rect x="10" y="8" width="600" height="404" rx="12" fill="#fff" stroke="${S}" stroke-width="3"/>
    <rect x="10" y="8" width="600" height="40" rx="12" fill="${S}"/><rect x="10" y="30" width="600" height="18" fill="${S}"/>
    <g data-id="url"><rect x="60" y="16" width="420" height="24" rx="12" fill="#fff"/>${txt(76,33,'https://vocestec.edu.gt/robotica/feria-2027',12,'#2e3340')}</g>
    <g data-id="title"><rect x="30" y="64" width="400" height="30" rx="4" fill="${O}"/>${txt(42,85,'Titular: Robots TEC brillan en la feria',15,'#fff',700)}</g>
    <g data-id="byline">${txt(30,116,'Por Equipo Redacción · 12 de marzo de 2027 · Foto: A. Pérez',11,'#5b6678')}</g>
    <g data-id="lead"><rect x="30" y="126" width="330" height="48" rx="4" fill="#f1ece5"/>${txt(40,146,'Entradilla: qué pasó, quién, dónde y cuándo,',12)}${txt(40,164,'resumido en dos o tres líneas.',12)}</g>
    <g data-id="image"><rect x="30" y="186" width="190" height="130" rx="6" fill="${G}"/><circle cx="125" cy="236" r="18" fill="#fff" opacity=".8"/><path d="M30 316 L90 262 L140 300 L170 276 L220 316 Z" fill="#fff" opacity=".7"/>${txt(30,334,'alt: “Estudiantes presentan un robot”',11,'#5b6678')}</g>
    <g>${[0,1,2,3,4].map(i=>`<rect x="236" y="${192+i*18}" width="${i===4?120:174}" height="8" rx="3" fill="#cfc8bd"/>`).join('')}<rect x="236" y="284" width="174" height="8" rx="3" fill="#cfc8bd"/></g>
    <g data-id="link">${txt(236,316,'Lee la entrevista completa',13,'#b35f1d',600)}<line x1="236" y1="320" x2="380" y2="320" stroke="#b35f1d" stroke-width="2"/></g>
    <g data-id="license"><rect x="30" y="350" width="560" height="42" rx="6" fill="#f1ece5"/><circle cx="56" cy="371" r="13" fill="none" stroke="${S}" stroke-width="2.5"/>${txt(56,375,'cc',11,S,700,'middle')}${txt(80,375,'Licencia CC BY 4.0 · Créditos: texto del equipo de redacción, fotografías con autorización',12)}</g>`);

  /* Pirámide invertida */
  const pyramid = () => svg(620,300,`
    <g data-id="top"><polygon points="30,20 590,20 530,100 90,100" fill="${O}"/>${txt(310,52,'Lo más importante',17,'#fff',700,'middle')}${txt(310,76,'qué, quién, cuándo, dónde, por qué',13,'#fff',400,'middle')}</g>
    <g data-id="mid"><polygon points="90,104 530,104 470,184 150,184" fill="${S}"/>${txt(310,138,'Detalles importantes',16,'#fff',700,'middle')}${txt(310,160,'cifras, citas, consecuencias',13,'#fff',400,'middle')}</g>
    <g data-id="low"><polygon points="150,188 470,188 410,268 210,268" fill="${G}"/>${txt(310,222,'Contexto y datos extra',15,'#fff',700,'middle')}${txt(310,244,'antecedentes, enlaces',12,'#fff',400,'middle')}</g>
    ${txt(612,14,'Se lee primero',11,'#5b6678',400,'end')}${txt(612,288,'Se puede recortar',11,'#5b6678',400,'end')}`);

  /* Equipo, software y plataformas */
  const devices = () => svg(700,260,`
    <g data-id="device">${box(14,30,150,64,'Equipo','#2e3340','#fff',16,'tableta · celular · PC')}</g>
    <g data-id="software">${box(14,150,150,64,'Software','#566074','#fff',16,'texto · imagen · audio · video')}</g>
    ${arrow(164,62,238,100)}${arrow(164,182,238,140)}
    <g data-id="creation">${box(240,84,150,72,'Contenido','#e07a2c','#fff',16,'se crea y se edita')}</g>
    ${arrow(390,120,462,120)}
    <g data-id="platform">${box(464,84,110,72,'Plataforma','#2e3340','#fff',15,'blog · wiki · sitio')}</g>
    ${arrow(574,120,622,120)}
    <g data-id="audience">${box(624,92,66,56,'Público','#1e9e5a','#fff',13)}</g>
    ${txt(350,246,'El equipo y el software determinan qué contenido puedes producir; la plataforma, quién lo ve.',12,'#5b6678',400,'middle')}`);

  /* Anatomía de una URL */
  const urlanatomy = () => svg(700,230,`
    <rect x="10" y="40" width="680" height="52" rx="26" fill="#fff" stroke="${S}" stroke-width="3"/>
    <g data-id="protocol"><rect x="26" y="50" width="76" height="32" rx="8" fill="${S}"/>${txt(64,71,'https://',14,'#fff',700,'middle')}</g>
    <g data-id="subdomain"><rect x="106" y="50" width="52" height="32" rx="8" fill="${G}"/>${txt(132,71,'www.',14,'#fff',700,'middle')}</g>
    <g data-id="domain"><rect x="162" y="50" width="108" height="32" rx="8" fill="${O}"/>${txt(216,71,'vocestec',14,'#fff',700,'middle')}</g>
    <g data-id="tld"><rect x="274" y="50" width="74" height="32" rx="8" fill="${S}"/>${txt(311,71,'.edu.gt',14,'#fff',700,'middle')}</g>
    <g data-id="path"><rect x="352" y="50" width="152" height="32" rx="8" fill="${G}"/>${txt(428,71,'/robotica/feria',14,'#fff',700,'middle')}</g>
    <g data-id="query"><rect x="508" y="50" width="86" height="32" rx="8" fill="${O}"/>${txt(551,71,'?pagina=2',14,'#fff',700,'middle')}</g>
    <g data-id="anchor"><rect x="598" y="50" width="82" height="32" rx="8" fill="${S}"/>${txt(639,71,'#galeria',14,'#fff',700,'middle')}</g>
    ${txt(350,140,'Toca cada parte de la dirección para ver qué indica.',13,'#5b6678',400,'middle')}
    ${txt(350,180,'Una URL clara y corta ayuda a las personas y a los buscadores.',13,'#1f232c',600,'middle')}`);

  /* Cliente - servidor */
  const clientserver = () => svg(720,250,`
    <g data-id="client">${box(10,70,140,90,'Cliente','#2e3340','#fff',17,'navegador + tableta')}</g>
    <g data-id="request">${arrow(150,100,298,100,O)}${txt(224,90,'1. Solicitud HTTP',12,'#c4600f',600,'middle')}</g>
    <g data-id="dns">${box(300,10,120,56,'DNS','#566074','#fff',15,'nombre → IP')}</g>
    <g data-id="server">${box(300,92,120,90,'Servidor','#e07a2c','#fff',17,'HTML · CSS · JS')}</g>
    <g data-id="response">${arrow(298,150,150,150,'#1e9e5a')}${txt(224,170,'2. Respuesta (200 OK)',12,'#16794a',600,'middle')}</g>
    <g data-id="render">${box(480,70,230,90,'El navegador dibuja la página','#fff','#2e3340',14,'estructura + estilo + comportamiento')}<rect x="480" y="70" width="230" height="90" rx="12" fill="none" stroke="${S}" stroke-width="2.5"/></g>
    ${arrow(420,137,478,125)}
    ${txt(360,226,'Escribes una dirección → el DNS la traduce → el servidor responde → el navegador muestra el resultado.',12,'#5b6678',400,'middle')}`);

  /* HTML, CSS y JavaScript */
  const layers = () => svg(660,230,`
    <g data-id="html"><rect x="20" y="20" width="200" height="150" rx="14" fill="${S}"/>${txt(120,62,'HTML',24,'#fff',700,'middle')}${txt(120,92,'Estructura',15,'#fff',600,'middle')}${txt(120,116,'títulos, párrafos,',12,'#fff',400,'middle')}${txt(120,134,'imágenes, enlaces',12,'#fff',400,'middle')}</g>
    <g data-id="css"><rect x="230" y="20" width="200" height="150" rx="14" fill="${O}"/>${txt(330,62,'CSS',24,'#fff',700,'middle')}${txt(330,92,'Presentación',15,'#fff',600,'middle')}${txt(330,116,'color, tipografía,',12,'#fff',400,'middle')}${txt(330,134,'espacios, diseño',12,'#fff',400,'middle')}</g>
    <g data-id="js"><rect x="440" y="20" width="200" height="150" rx="14" fill="${G}"/>${txt(540,62,'JavaScript',24,'#fff',700,'middle')}${txt(540,92,'Comportamiento',15,'#fff',600,'middle')}${txt(540,116,'botones, juegos,',12,'#fff',400,'middle')}${txt(540,134,'cálculos, interacción',12,'#fff',400,'middle')}</g>
    ${txt(330,206,'Tres lenguajes, tres tareas: esqueleto, ropa y movimiento.',13,'#5b6678',400,'middle')}`);

  /* Tipos de plano */
  const fig = (cx,cy,k)=>`<g transform="translate(${cx} ${cy}) scale(${k})"><circle cx="0" cy="-40" r="16" fill="#e8c9a8"/><path d="M-32 80 V-8 a32 32 0 0 1 64 0 V80 Z" fill="${O}"/><rect x="-14" y="-26" width="28" height="12" rx="3" fill="${S}" opacity=".0"/></g>`;
  const shots = () => svg(680,250,`
    <defs><clipPath id="c1"><rect x="10" y="10" width="150" height="170"/></clipPath><clipPath id="c2"><rect x="176" y="10" width="150" height="170"/></clipPath><clipPath id="c3"><rect x="342" y="10" width="150" height="170"/></clipPath><clipPath id="c4"><rect x="508" y="10" width="150" height="170"/></clipPath></defs>
    <g data-id="general"><rect x="10" y="10" width="150" height="170" fill="#dfe6ee" stroke="${S}" stroke-width="2"/><g clip-path="url(#c1)">${fig(85,120,0.55)}<rect x="10" y="150" width="150" height="30" fill="#b9c4d0"/></g>${txt(85,205,'Plano general',13,S,700,'middle')}${txt(85,223,'persona y lugar',11,'#5b6678',400,'middle')}</g>
    <g data-id="medio"><rect x="176" y="10" width="150" height="170" fill="#dfe6ee" stroke="${S}" stroke-width="2"/><g clip-path="url(#c2)">${fig(251,92,1.05)}</g>${txt(251,205,'Plano medio',13,S,700,'middle')}${txt(251,223,'de la cintura hacia arriba',11,'#5b6678',400,'middle')}</g>
    <g data-id="primer"><rect x="342" y="10" width="150" height="170" fill="#dfe6ee" stroke="${S}" stroke-width="2"/><g clip-path="url(#c3)">${fig(417,120,1.9)}</g>${txt(417,205,'Primer plano',13,S,700,'middle')}${txt(417,223,'rostro y emoción',11,'#5b6678',400,'middle')}</g>
    <g data-id="detalle"><rect x="508" y="10" width="150" height="170" fill="#dfe6ee" stroke="${S}" stroke-width="2"/><g clip-path="url(#c4)"><circle cx="583" cy="95" r="52" fill="${G}"/><circle cx="583" cy="95" r="30" fill="#2e3340"/><circle cx="583" cy="95" r="10" fill="${O}"/></g>${txt(583,205,'Plano detalle',13,S,700,'middle')}${txt(583,223,'un objeto o sensor',11,'#5b6678',400,'middle')}</g>`);

  /* Línea de tiempo de edición */
  const timeline = () => svg(680,270,`
    <rect x="10" y="10" width="660" height="250" rx="12" fill="#1f232c"/>
    ${[['Video',40,'#566074'],['Títulos',84,'#e07a2c'],['Voz en off',128,'#1e9e5a'],['Música',172,'#8a93a8'],['Subtítulos',216,'#c9a227']].map(t=>`<text x="22" y="${t[1]+22}" font-size="12" fill="#cfd6de" ${F}>${t[0]}</text>`).join('')}
    <g data-id="video"><rect x="110" y="40" width="130" height="32" rx="5" fill="#566074"/><rect x="244" y="40" width="150" height="32" rx="5" fill="#6b7790"/><rect x="398" y="40" width="130" height="32" rx="5" fill="#566074"/>${txt(175,61,'toma 1',12,'#fff',600,'middle')}${txt(319,61,'toma 2',12,'#fff',600,'middle')}${txt(463,61,'toma 3',12,'#fff',600,'middle')}</g>
    <g data-id="transition"><rect x="236" y="36" width="16" height="40" rx="4" fill="#fff" opacity=".9"/><path d="M240 46 L248 56 L240 66 Z" fill="${S}"/></g>
    <g data-id="titles"><rect x="120" y="84" width="90" height="32" rx="5" fill="#e07a2c"/>${txt(165,105,'Título',12,'#fff',600,'middle')}<rect x="420" y="84" width="100" height="32" rx="5" fill="#e07a2c"/>${txt(470,105,'Créditos',12,'#fff',600,'middle')}</g>
    <g data-id="voice"><rect x="150" y="128" width="340" height="32" rx="5" fill="#1e9e5a"/><path d="M160 144 q8 -14 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/></g>
    <g data-id="music"><rect x="110" y="172" width="430" height="32" rx="5" fill="#8a93a8" opacity=".85"/>${txt(325,193,'música libre de derechos (volumen bajo)',12,'#fff',600,'middle')}</g>
    <g data-id="captions"><rect x="150" y="216" width="100" height="32" rx="5" fill="#c9a227"/><rect x="256" y="216" width="110" height="32" rx="5" fill="#c9a227"/><rect x="372" y="216" width="118" height="32" rx="5" fill="#c9a227"/>${txt(200,237,'frase 1',11,'#1f232c',600,'middle')}${txt(311,237,'frase 2',11,'#1f232c',600,'middle')}${txt(431,237,'frase 3',11,'#1f232c',600,'middle')}</g>
    <g data-id="playhead"><line x1="318" y1="26" x2="318" y2="252" stroke="#ff5a5a" stroke-width="2.5"/><polygon points="310,22 326,22 318,34" fill="#ff5a5a"/></g>`);

  /* Circuito: Arduino + LED */
  const circuit = () => svg(660,300,`
    <g data-id="arduino"><rect x="20" y="40" width="170" height="210" rx="12" fill="#566074"/>${txt(105,70,'Arduino Uno',15,'#fff',700,'middle')}<rect x="150" y="80" width="40" height="150" fill="#1f232c" opacity=".6"/>${txt(170,100,'13',11,'#fff',700,'middle')}${txt(170,220,'GND',11,'#fff',700,'middle')}<circle cx="170" cy="108" r="4" fill="#f2a65a"/><circle cx="170" cy="204" r="4" fill="#f2a65a"/></g>
    <g data-id="wire"><path d="M174 108 H260" stroke="#e35d5d" stroke-width="4" fill="none"/><path d="M174 204 H300 V246 H520" stroke="#2e3340" stroke-width="4" fill="none"/></g>
    <g data-id="resistor"><rect x="260" y="92" width="86" height="32" rx="6" fill="#d9b88f"/><rect x="278" y="92" width="8" height="32" fill="#a33"/><rect x="294" y="92" width="8" height="32" fill="#a33"/><rect x="310" y="92" width="8" height="32" fill="#2e3340" opacity=".0"/><rect x="326" y="92" width="8" height="32" fill="#c9a227"/>${txt(303,146,'220 Ω',12,S,700,'middle')}</g>
    <g data-id="led"><path d="M346 108 H430" stroke="#e35d5d" stroke-width="4" fill="none"/><circle cx="470" cy="108" r="40" fill="#ff5a5a"/><circle cx="470" cy="108" r="40" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>${txt(470,113,'LED',14,'#fff',700,'middle')}<path d="M470 148 V246" stroke="#2e3340" stroke-width="4" fill="none"/></g>
    <g data-id="code"><rect x="360" y="170" width="280" height="70" rx="8" fill="#f1ece5" stroke="${S}"/>${txt(374,192,'digitalWrite(13, HIGH);',13,S,600)}${txt(374,212,'delay(1000);',13,S,600)}${txt(374,232,'digitalWrite(13, LOW);',13,S,600)}</g>
    ${txt(330,282,'Pin 13 → resistencia → LED → GND. El código enciende y apaga el LED cada segundo.',12,'#5b6678',400,'middle')}`);

  /* Producción audiovisual */
  const production = () => svg(740,200,`
    ${[['Preproducción','idea · guion · storyboard · permisos','#2e3340'],['Producción','grabación de tomas y voz','#e07a2c'],['Postproducción','edición · efectos · sonido · subtítulos','#566074'],['Difusión','publicación · formatos · público','#1e9e5a']].map((s,i)=>
      `<g><rect x="${10+i*184}" y="40" width="160" height="100" rx="14" fill="${s[2]}"/><text x="${90+i*184}" y="80" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" ${F}>${s[0]}</text><foreignObject x="${18+i*184}" y="90" width="144" height="46"><div xmlns="http://www.w3.org/1999/xhtml" style="color:#fff;font:12px Roboto,Arial,sans-serif;text-align:center">${s[1]}</div></foreignObject></g>${i<3?arrow(170+i*184,90,192+i*184,90):''}`).join('')}
    ${txt(370,176,'Entre más se planifica antes de grabar, menos se corrige después de editar.',13,'#5b6678',400,'middle')}`);

  const map = {webarticle,pyramid,devices,urlanatomy,clientserver,layers,shots,timeline,circuit,production};

  const spots = {
    webarticle:{
      url:['Dirección (URL)','Debe ser corta y descriptiva: palabras claras separadas con guiones, sin símbolos raros. Ayuda a quien comparte el enlace y a los buscadores a entender el tema.'],
      title:['Titular (título principal)','Resume el tema con palabras clave. Es lo primero que se lee y suele coincidir con la etiqueta de título que ven los buscadores. Cada página debería tener uno propio.'],
      byline:['Créditos y fecha','Autoría, fecha de publicación y crédito de las fotografías. Dan confianza y permiten verificar quién publica y cuándo.'],
      lead:['Entradilla o resumen inicial','Primer párrafo con lo esencial (qué, quién, cuándo, dónde). Aplica la pirámide invertida: si alguien solo lee esto, ya se informó.'],
      image:['Imagen con texto alternativo','Toda imagen informativa lleva un texto alternativo (alt) que la describe para lectores de pantalla y cuando la imagen no carga. También ayuda a los buscadores.'],
      link:['Hipervínculo descriptivo','El texto del enlace debe decir a dónde lleva (“Lee la entrevista completa”), no “haz clic aquí”. Mejora la accesibilidad y la comprensión.'],
      license:['Licencia y créditos de uso','Indica bajo qué licencia (por ejemplo Creative Commons) se puede reutilizar el contenido y reconoce las fuentes y herramientas, incluida la IA si se usó.']
    },
    pyramid:{
      top:['Base de la pirámide: lo más importante','Va primero: la respuesta a qué ocurrió, quién, cuándo, dónde y por qué. Es el texto que debe entenderse aunque el lector se detenga aquí.'],
      mid:['Detalles importantes','Cifras, citas textuales, consecuencias y explicaciones que amplían el hecho principal.'],
      low:['Contexto y datos adicionales','Antecedentes, enlaces a fuentes y datos secundarios. Si el espacio falta, esta parte se puede recortar sin perder la noticia.']
    },
    devices:{
      device:['Equipo de cómputo','Tablet, celular o computadora. Cada uno limita o facilita tareas: la cámara y el micrófono del celular sirven para grabar; la computadora, para editar y programar con comodidad.'],
      software:['Software de creación','Programas o aplicaciones para texto, imagen, audio, video o web. Pueden ser libres, propietarios o en la nube (se usan desde el navegador).'],
      creation:['Contenido digital','El producto: artículo, imagen, video, audio o sitio. Su calidad depende de la exactitud, la usabilidad, la accesibilidad y el diseño.'],
      platform:['Plataforma de publicación','Blog, wiki, sitio web o red social: el lugar donde el contenido se publica y se encuentra. Cada una tiene reglas, formatos y público distintos.'],
      audience:['Público','Las personas que leen, ven o escuchan. Conocer su dispositivo, su conexión y sus necesidades guía todas tus decisiones de producción.']
    },
    urlanatomy:{
      protocol:['Protocolo','Indica cómo se comunica el navegador con el servidor. https cifra la conexión; es la opción segura y la que debes usar.'],
      subdomain:['Subdominio','Prefijo opcional que divide un sitio en secciones (www, blog, aula). Pertenece al mismo dominio principal.'],
      domain:['Nombre de dominio','El nombre que registra una persona u organización. Debe ser fácil de recordar y escribir. El DNS lo traduce a una dirección IP.'],
      tld:['Extensión (TLD)','Final del dominio: .com (comercial), .org (organizaciones), .edu.gt (educación en Guatemala), .gob.gt (gobierno de Guatemala). Orienta sobre el tipo de sitio, pero no garantiza que sea confiable.'],
      path:['Ruta','Ubicación de la página dentro del sitio, como carpetas. Una ruta con palabras claras ayuda a entender el contenido antes de abrirlo.'],
      query:['Parámetros','Datos que se envían después del signo de interrogación, por ejemplo el número de página o una búsqueda.'],
      anchor:['Ancla','Lleva a una sección concreta de la misma página (después del #).']
    },
    clientserver:{
      client:['Cliente','El dispositivo y el navegador de la persona que visita. Envía solicitudes y muestra lo que recibe.'],
      request:['Solicitud HTTP','Mensaje que pide una página o recurso. Incluye la dirección, el método (por ejemplo GET) y datos del navegador.'],
      dns:['DNS','El sistema de nombres de dominio traduce el nombre (vocestec.edu.gt) a la dirección IP del servidor.'],
      server:['Servidor','Computadora que guarda los archivos del sitio y responde a las solicitudes con HTML, CSS, JavaScript, imágenes y más.'],
      response:['Respuesta','Contiene un código de estado (200 correcto, 404 no encontrado) y el contenido pedido.'],
      render:['El navegador dibuja la página','Lee el HTML para armar la estructura, aplica el CSS para el estilo y ejecuta JavaScript para el comportamiento.']
    },
    layers:{
      html:['HTML: la estructura','Lenguaje de marcado que organiza el contenido con etiquetas: títulos (h1), párrafos (p), imágenes (img), enlaces (a) y listas.'],
      css:['CSS: la presentación','Define cómo se ve cada elemento: colores, tipografía, márgenes, tamaños y la adaptación a pantallas pequeñas.'],
      js:['JavaScript: el comportamiento','Lenguaje de programación que hace la página interactiva: responde a clics, valida formularios, calcula y actualiza el contenido sin recargar.']
    },
    shots:{
      general:['Plano general','Muestra a la persona completa y el entorno. Sirve para ubicar al espectador: dónde ocurre la acción.'],
      medio:['Plano medio','Corta aproximadamente a la altura de la cintura. Es el más usado en entrevistas y tutoriales porque muestra gestos y rostro.'],
      primer:['Primer plano','Encuadra el rostro. Transmite emoción y atención; úsalo con moderación para dar énfasis.'],
      detalle:['Plano detalle','Acerca un objeto o una parte (un sensor, un tornillo, una mano). Ideal para explicar cómo funciona un componente del robot.']
    },
    timeline:{
      video:['Pista de video','Aquí se ordenan y recortan las tomas. El orden cuenta la historia; recortar el aire entre frases da ritmo.'],
      transition:['Transición','Efecto entre dos tomas (fundido, corte, deslizamiento). Usa pocas y de forma consistente: demasiadas distraen.'],
      titles:['Pista de títulos','Rótulos, nombres de las personas, créditos y datos en pantalla. Deben ser legibles: buen contraste, tamaño y tiempo suficiente.'],
      voice:['Voz en off','Narración grabada. Graba en un lugar silencioso, cerca del micrófono, y nivela el volumen para que se entienda claramente.'],
      music:['Música de fondo','Debe ser libre de derechos o con licencia que permita su uso, y quedar por debajo de la voz. Cita siempre la fuente.'],
      captions:['Subtítulos','Texto sincronizado con el audio. Mejoran la accesibilidad (personas sordas o con sonido apagado) y la comprensión. Revísalos: los automáticos cometen errores.'],
      playhead:['Cabezal de reproducción','Marca el instante que se está viendo. Se mueve para cortar, previsualizar y sincronizar las pistas.']
    },
    circuit:{
      arduino:['Placa Arduino Uno','Microcontrolador programable. Tiene pines digitales que pueden dar o leer señales de 0 o 5 voltios. En Tinkercad Circuits se simula sin hardware real.'],
      wire:['Cables','Unen los componentes. Un circuito necesita un camino completo desde el pin hasta GND (tierra).'],
      resistor:['Resistencia','Limita la corriente para proteger el LED. Un valor común con 5 V es 220 Ω; verifica con la hoja de datos o el simulador.'],
      led:['LED','Diodo emisor de luz. Tiene polaridad: la pata larga (ánodo) va hacia el pin y la corta (cátodo) hacia GND.'],
      code:['Programa','Instrucciones que ejecuta la placa. digitalWrite enciende o apaga un pin y delay espera un tiempo en milisegundos.']
    }
  };
  /* ---------- Ilustraciones genéricas controladas por datos (ART.fig) ----------
     Permiten añadir un diagrama a cualquier semana sin dibujar SVG a mano.
     Tipos: flow, cycle, matrix, compare, stack, funnel, mock, timeline, venn. */
  const wrapT = (t,n)=>{const w=String(t).split(' ');const L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L};
  const tl = (x,y,t,n,fs,fill,wt,anchor,lh)=>wrapT(t,n).map((l,i)=>txt(x,y+i*(lh||fs+4),l,fs,fill,wt,anchor)).join('');
  const PAL = ['#2e3340','#e07a2c','#566074','#c9661d','#3d4659','#f2a65a'];
  const esc = s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const FIG = {
    flow(s){
      const it=s.items, n=it.length, per=n<=4?n:Math.ceil(n/2), rows=Math.ceil(n/per), W=760, gap=34;
      const bw=Math.floor((W-gap*(per-1))/per), bh=96, H=rows*bh+(rows-1)*52+16;
      let g='';
      it.forEach((x,i)=>{
        const r=Math.floor(i/per), c=i%per, bx=c*(bw+gap), by=8+r*(bh+52), fill=PAL[i%2?0:2];
        g+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="12" fill="${i===n-1?O:fill}"/><circle cx="${bx+16}" cy="${by+16}" r="11" fill="#fff"/>${txt(bx+16,by+20,i+1,12,S,700,'middle')}`;
        g+=tl(bx+bw/2,by+40,esc(x[0]),Math.floor(bw/8.2),14,'#fff',700,'middle',16);
        if(x[1]) g+=tl(bx+bw/2,by+bh-24,esc(x[1]),Math.floor(bw/6.6),11,'#fff',400,'middle',13);
        if(c<per-1 && i<n-1) g+=arrow(bx+bw+3,by+bh/2,bx+bw+gap-3,by+bh/2);
        if(c===per-1 && i<n-1) g+=`<path d="M${bx+bw/2} ${by+bh+3} V${by+bh+26} H${bw/2} V${by+bh+48}" fill="none" stroke="#5b6678" stroke-width="2.5" marker-end="url(#ah)"/>`;
      });
      return svg(W,H,g);
    },
    cycle(s){
      const it=s.items, n=it.length, cx=380, cy=190, R=135; let g='';
      const pos=it.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+R*1.55*Math.cos(a),cy+R*Math.sin(a)]});
      pos.forEach((p,i)=>{const q=pos[(i+1)%n];const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;const ox=cx+(mx-cx)*1.18,oy=cy+(my-cy)*1.18;
        g+=`<path d="M${p[0]} ${p[1]} Q${ox} ${oy} ${q[0]} ${q[1]}" fill="none" stroke="#9aa3b2" stroke-width="2.5" marker-end="url(#ah)"/>`});
      pos.forEach((p,i)=>{const w=150,h=50;g+=`<rect x="${p[0]-w/2}" y="${p[1]-h/2}" width="${w}" height="${h}" rx="25" fill="${i===0?O:S}"/>`+tl(p[0],p[1]-(wrapT(it[i],20).length>1?6:-4),esc(it[i]),20,12.5,'#fff',600,'middle',14)});
      if(s.center) g+=tl(cx,cy-4,esc(s.center),18,15,S,700,'middle',18);
      return svg(760,390,g);
    },
    matrix(s){
      const q=s.cells, W=760, H=400, x0=70, y0=20, cw=(W-x0-10)/2, ch=(H-y0-50)/2; let g='';
      const cols=['#fff3e8','#eef0f4','#eef0f4','#fff3e8'];
      q.forEach((c,i)=>{const r=Math.floor(i/2),k=i%2,bx=x0+k*cw,by=y0+r*ch;
        g+=`<rect x="${bx+3}" y="${by+3}" width="${cw-6}" height="${ch-6}" rx="12" fill="${cols[i]}" stroke="${i===(s.best??-1)?O:'#d6dae2'}" stroke-width="${i===(s.best??-1)?3:1.5}"/>`+txt(bx+16,by+30,esc(c[0]),15,S,700)+tl(bx+16,by+54,esc(c[1]),Math.floor((cw-30)/6.6),12,'#444',400,'start',15)});
      g+=txt(x0+cw,H-20,esc(s.x||''),13,G,700,'middle')+`<text transform="translate(26 ${y0+ch}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="700" fill="${G}" ${F}>${esc(s.y||'')}</text>`;
      g+=txt(x0+8,H-34,esc((s.xl||[])[0]||''),11,G)+txt(W-14,H-34,esc((s.xl||[])[1]||''),11,G,400,'end');
      return svg(W,H,g);
    },
    compare(s){
      const cs=s.cols, n=cs.length, W=760, gap=16, cw=(W-gap*(n-1))/n; let g='', mh=0;
      cs.forEach(c=>{mh=Math.max(mh,c[1].reduce((a,t)=>a+wrapT(t,Math.floor((cw-34)/6.5)).length*15+8,0))});
      const H=62+mh+16;
      cs.forEach((c,i)=>{const bx=i*(cw+gap);g+=`<rect x="${bx}" y="4" width="${cw}" height="${H-8}" rx="14" fill="#fff" stroke="#d6dae2" stroke-width="1.5"/><path d="M${bx} 18 a14 14 0 0 1 14 -14 h${cw-28} a14 14 0 0 1 14 14 V52 H${bx} Z" fill="${c[2]||PAL[i%PAL.length]}"/>`+tl(bx+cw/2,wrapT(esc(c[0]),Math.floor(cw/9)).length>1?26:34,esc(c[0]),Math.floor(cw/9),16,'#fff',700,'middle',18);
        let y=76;c[1].forEach(t=>{const L=wrapT(esc(t),Math.floor((cw-34)/6.5));g+=`<circle cx="${bx+16}" cy="${y-4}" r="3.5" fill="${O}"/>`+L.map((l,k)=>txt(bx+28,y+k*15,l,12,'#333')).join('');y+=L.length*15+8})});
      return svg(W,H,g);
    },
    stack(s){
      const it=s.items, bh=58, W=760, H=it.length*(bh+8)+8; let g='';
      it.forEach((x,i)=>{const by=8+i*(bh+8);g+=`<rect x="0" y="${by}" width="${W}" height="${bh}" rx="10" fill="${i%2?'#f4f1ec':'#fff3e8'}" stroke="#e1d9ce"/><rect x="0" y="${by}" width="190" height="${bh}" rx="10" fill="${PAL[i%PAL.length]}"/>`+tl(95,by+bh/2-(wrapT(x[0],20).length>1?6:-4),esc(x[0]),20,14,'#fff',700,'middle',16)+tl(206,by+24,esc(x[1]),Math.floor((W-220)/6.4),12.5,'#333',400,'start',16)});
      return svg(W,H,g);
    },
    funnel(s){
      const it=s.items, n=it.length, W=760, bh=58, H=n*(bh+4)+8; let g='';
      it.forEach((x,i)=>{const t=i/n,u=(i+1)/n,wt=W*(1-t*.62),wb=W*(1-u*.62),y=4+i*(bh+4),xo=(W-wt)/2,xb=(W-wb)/2;
        g+=`<polygon points="${xo},${y} ${xo+wt},${y} ${xb+wb},${y+bh} ${xb},${y+bh}" fill="${PAL[i%PAL.length]}"/>`+txt(W/2,y+24,esc(x[0]),14.5,'#fff',700,'middle')+tl(W/2,y+41,esc(x[1]||''),Math.floor(wb/6.3),11.5,'#fff',400,'middle',13)});
      return svg(W,H,g);
    },
    mock(s){
      const rows=s.rows, W=760, rh=64, H=64+rows.length*rh+16; let g=`<rect x="4" y="4" width="${W-8}" height="${H-8}" rx="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M4 16 a12 12 0 0 1 12 -12 h${W-32} a12 12 0 0 1 12 12 V44 H4 Z" fill="${S}"/><circle cx="26" cy="24" r="5" fill="#ff6b5e"/><circle cx="44" cy="24" r="5" fill="#f2a65a"/><circle cx="62" cy="24" r="5" fill="#e07a2c"/><rect x="84" y="13" width="${W-120}" height="22" rx="11" fill="#fff"/>${txt(98,29,esc(s.bar||''),12,'#555')}`;
      rows.forEach((r,i)=>{const y=58+i*rh;g+=`<rect x="22" y="${y}" width="${W-44}" height="${rh-10}" rx="8" fill="${i%2?'#f6f7f9':'#fff8f2'}" stroke="#e6e0d8"/><circle cx="46" cy="${y+(rh-10)/2}" r="13" fill="${O}"/>${txt(46,y+(rh-10)/2+5,i+1,13,'#fff',700,'middle')}`+txt(70,y+22,esc(r[0]),13,S,700)+tl(70,y+39,esc(r[1]),Math.floor((W-120)/6.2),12,'#555',400,'start',14)});
      return svg(W,H,g);
    },
    timeline(s){
      const it=s.items, n=it.length, W=760, H=300, x0=40, dx=(W-2*x0)/Math.max(n-1,1); let g=`<line x1="${x0-10}" y1="${H/2}" x2="${W-x0+10}" y2="${H/2}" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`;
      it.forEach((x,i)=>{const cx=n===1?W/2:x0+i*dx,up=i%2===0;g+=`<circle cx="${cx}" cy="${H/2}" r="11" fill="${O}" stroke="#fff" stroke-width="3"/>`;
        const ty=up?H/2-34:H/2+40,tw=Math.min(150,dx*1.7||150),a=cx<tw/2?'start':cx>W-tw/2?'end':'middle';
        g+=`<line x1="${cx}" y1="${H/2+(up?-12:12)}" x2="${cx}" y2="${up?H/2-26:H/2+30}" stroke="#9aa3b2" stroke-width="2"/>`;
        const L1=wrapT(esc(x[1]),Math.floor(tw/7)),L2=x[2]?wrapT(esc(x[2]),Math.floor(tw/6)):[];
        const total=1+L1.length+L2.length; const y0=up?ty-total*14+4:ty;
        g+=txt(cx,y0,esc(x[0]),14,O,700,a)+L1.map((l,k)=>txt(cx,y0+16+k*14,l,12.5,S,700,a)).join('')+L2.map((l,k)=>txt(cx,y0+16+L1.length*14+k*13,l,11.5,'#555',400,a)).join('')});
      return svg(W,H,g);
    },
    venn(s){
      const W=760,H=330; let g=`<circle cx="290" cy="165" r="140" fill="${S}" fill-opacity=".85"/><circle cx="470" cy="165" r="140" fill="${O}" fill-opacity=".85"/>`;
      g+=txt(215,40,esc(s.a[0]),16,S,700,'middle')+txt(545,40,esc(s.b[0]),16,'#b4570f',700,'middle');
      s.a[1].forEach((t,i)=>g+=tl(215,120+i*40,esc(t),16,13,'#fff',500,'middle',14));
      s.b[1].forEach((t,i)=>g+=tl(545,120+i*40,esc(t),16,13,'#fff',500,'middle',14));
      g+=txt(380,H-8,esc(s.mid[0]),14,'#333',700,'middle');
      s.mid[1].forEach((t,i)=>g+=tl(380,125+i*40,esc(t),11,12.5,'#fff',700,'middle',13));
      return svg(W,H,g);
    }
  };
  const figData = spec=>{ if(!spec||!FIG[spec.k]) return ''; return FIG[spec.k](spec); };
  /* ---------- Ilustraciones con dibujos (ART.pic) ----------
     Escenas planas y grandes, al estilo de las ilustraciones de la referencia:
     cada elemento es un dibujo con su etiqueta. */
  const K={s:'#2e3340',o:'#e07a2c',lo:'#f2a65a',g:'#566074',w:'#fff',b:'#fff3e8',y:'#f2a65a',gr:'#566074',bl:'#f2a65a',r:'#ff6b6b',l:'#e8ebf0'};
  const ICON={
    laptop:`<rect x="16" y="20" width="68" height="46" rx="5" fill="${K.s}"/><rect x="22" y="26" width="56" height="34" rx="2" fill="${K.b}"/><path d="M8 72h84l-6 10H14z" fill="${K.g}"/><rect x="30" y="34" width="26" height="4" rx="2" fill="${K.o}"/><rect x="30" y="43" width="38" height="4" rx="2" fill="${K.g}" opacity=".5"/>`,
    tablet:`<rect x="14" y="12" width="72" height="76" rx="9" fill="${K.s}"/><rect x="21" y="20" width="58" height="60" rx="3" fill="${K.b}"/><circle cx="50" cy="84" r="2.5" fill="${K.w}"/><rect x="28" y="30" width="30" height="5" rx="2.5" fill="${K.o}"/><rect x="28" y="42" width="44" height="4" rx="2" fill="${K.g}" opacity=".5"/><rect x="28" y="52" width="36" height="4" rx="2" fill="${K.g}" opacity=".5"/>`,
    phone:`<rect x="30" y="8" width="40" height="84" rx="9" fill="${K.s}"/><rect x="35" y="17" width="30" height="62" rx="3" fill="${K.b}"/><circle cx="50" cy="86" r="3" fill="${K.w}"/><rect x="39" y="25" width="18" height="5" rx="2.5" fill="${K.o}"/><rect x="39" y="36" width="22" height="22" rx="3" fill="${K.lo}"/>`,
    globe:`<circle cx="50" cy="50" r="38" fill="${K.bl}"/><path d="M28 30c8-6 16-4 20 2s-2 12-8 14-12 6-10 14c-8-6-12-18-2-30zM60 56c8-2 16 4 16 10s-8 14-14 12-6-18-2-22z" fill="${K.gr}"/><circle cx="50" cy="50" r="38" fill="none" stroke="${K.s}" stroke-width="4"/>`,
    document:`<path d="M24 10h38l16 16v64H24z" fill="${K.w}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M62 10v16h16" fill="${K.lo}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><rect x="33" y="40" width="36" height="5" rx="2.5" fill="${K.o}"/><rect x="33" y="52" width="36" height="5" rx="2.5" fill="${K.g}" opacity=".5"/><rect x="33" y="64" width="26" height="5" rx="2.5" fill="${K.g}" opacity=".5"/>`,
    image:`<rect x="10" y="18" width="80" height="64" rx="8" fill="${K.b}" stroke="${K.s}" stroke-width="4"/><circle cx="32" cy="38" r="8" fill="${K.y}"/><path d="M12 76l24-26 16 16 14-12 22 22z" fill="${K.gr}"/><path d="M52 66l14-12 22 22H62z" fill="${K.g}" opacity=".5"/>`,
    music:`<path d="M38 70V24l42-10v46" fill="none" stroke="${K.s}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="30" cy="72" rx="13" ry="10" fill="${K.o}"/><ellipse cx="72" cy="62" rx="13" ry="10" fill="${K.o}"/>`,
    film:`<rect x="12" y="38" width="76" height="48" rx="6" fill="${K.s}"/><path d="M10 20l78-8 3 18-78 8z" fill="${K.o}"/><path d="M26 18l10 14M46 16l10 14M66 14l10 14" stroke="${K.w}" stroke-width="5"/><path d="M42 50l22 12-22 12z" fill="${K.w}"/>`,
    book:`<path d="M50 24C38 14 22 14 8 20v58c14-6 30-6 42 4z" fill="${K.w}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M50 24c12-10 28-10 42-4v58c-14-6-30-6-42 4z" fill="${K.lo}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M18 34c8-2 18-2 24 2M18 46c8-2 18-2 24 2M58 36c6-4 16-4 24-2M58 48c6-4 16-4 24-2" stroke="${K.g}" stroke-width="3" fill="none" opacity=".5"/>`,
    magnifier:`<circle cx="42" cy="42" r="28" fill="${K.b}" stroke="${K.s}" stroke-width="7"/><path d="M63 63l24 24" stroke="${K.o}" stroke-width="12" stroke-linecap="round"/><path d="M28 36a16 16 0 0 1 14-12" stroke="${K.w}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    check:`<circle cx="50" cy="50" r="38" fill="${K.gr}"/><path d="M30 52l14 14 26-30" stroke="${K.w}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    pencil:`<path d="M62 14l24 24-44 44-30 6 6-30z" fill="${K.y}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M62 14l24 24-8 8-24-24z" fill="${K.r}"/><path d="M18 58l24 24-30 6z" fill="${K.l}" stroke="${K.s}" stroke-width="3"/>`,
    link:`<rect x="8" y="34" width="48" height="26" rx="13" fill="none" stroke="${K.o}" stroke-width="9"/><rect x="44" y="40" width="48" height="26" rx="13" fill="none" stroke="${K.s}" stroke-width="9"/>`,
    megaphone:`<path d="M14 38h22l42-20v62L36 60H14z" fill="${K.o}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><rect x="22" y="58" width="16" height="26" rx="5" fill="${K.s}"/><path d="M84 36c6 4 6 20 0 24" stroke="${K.s}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    people:`<circle cx="34" cy="32" r="14" fill="${K.lo}" stroke="${K.s}" stroke-width="4"/><path d="M8 84c0-18 12-28 26-28s26 10 26 28z" fill="${K.o}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><circle cx="68" cy="38" r="12" fill="${K.b}" stroke="${K.s}" stroke-width="4"/><path d="M52 84c0-14 8-22 18-22s22 8 22 22z" fill="${K.bl}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/>`,
    lock:`<path d="M30 46V32a20 20 0 0 1 40 0v14" fill="none" stroke="${K.s}" stroke-width="9"/><rect x="20" y="44" width="60" height="44" rx="9" fill="${K.o}" stroke="${K.s}" stroke-width="4"/><circle cx="50" cy="62" r="7" fill="${K.s}"/><rect x="47" y="64" width="6" height="14" rx="3" fill="${K.s}"/>`,
    shield:`<path d="M50 8l36 12v26c0 22-16 38-36 46C30 84 14 68 14 46V20z" fill="${K.s}"/><path d="M50 16l28 10v20c0 16-12 30-28 37C34 76 22 62 22 46V26z" fill="${K.bl}"/><path d="M36 48l10 10 20-22" stroke="${K.w}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    code:`<rect x="8" y="16" width="84" height="68" rx="9" fill="${K.s}"/><circle cx="20" cy="27" r="3.5" fill="${K.r}"/><circle cx="31" cy="27" r="3.5" fill="${K.y}"/><circle cx="42" cy="27" r="3.5" fill="${K.gr}"/><path d="M36 48l-12 12 12 12M64 48l12 12-12 12M55 44l-10 32" stroke="${K.lo}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    server:`<rect x="14" y="12" width="72" height="22" rx="6" fill="${K.s}"/><rect x="14" y="39" width="72" height="22" rx="6" fill="${K.g}"/><rect x="14" y="66" width="72" height="22" rx="6" fill="${K.s}"/><g fill="${K.o}"><circle cx="28" cy="23" r="4"/><circle cx="28" cy="50" r="4"/><circle cx="28" cy="77" r="4"/></g><g stroke="${K.w}" stroke-width="3" opacity=".6"><path d="M48 23h28M48 50h28M48 77h28"/></g>`,
    robot:`<path d="M50 8v12" stroke="${K.s}" stroke-width="5"/><circle cx="50" cy="8" r="6" fill="${K.o}"/><rect x="20" y="22" width="60" height="44" rx="12" fill="${K.s}"/><circle cx="38" cy="43" r="8" fill="${K.b}"/><circle cx="62" cy="43" r="8" fill="${K.b}"/><circle cx="38" cy="43" r="3" fill="${K.s}"/><circle cx="62" cy="43" r="3" fill="${K.s}"/><rect x="38" y="55" width="24" height="5" rx="2.5" fill="${K.lo}"/><rect x="28" y="70" width="44" height="22" rx="8" fill="${K.o}"/><rect x="10" y="38" width="8" height="16" rx="4" fill="${K.g}"/><rect x="82" y="38" width="8" height="16" rx="4" fill="${K.g}"/>`,
    lightbulb:`<path d="M50 8C32 8 22 22 22 36c0 12 8 18 12 26h32c4-8 12-14 12-26C78 22 68 8 50 8z" fill="${K.y}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><rect x="36" y="66" width="28" height="10" rx="4" fill="${K.g}"/><rect x="40" y="78" width="20" height="8" rx="4" fill="${K.s}"/><path d="M38 34c2-8 8-12 14-12" stroke="${K.w}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    brush:`<path d="M78 8L48 50l8 8L92 22z" fill="${K.s}" transform="translate(-6 0)"/><path d="M44 52c-10-2-18 4-18 14 0 8-6 12-14 14 14 8 32 6 38-8 4-8 0-18-6-20z" fill="${K.o}" stroke="${K.s}" stroke-width="3" stroke-linejoin="round"/><circle cx="18" cy="26" r="7" fill="${K.r}"/><circle cx="34" cy="16" r="6" fill="${K.y}"/><circle cx="14" cy="44" r="6" fill="${K.bl}"/>`,
    camera:`<rect x="8" y="28" width="84" height="56" rx="10" fill="${K.s}"/><path d="M32 28l6-10h24l6 10z" fill="${K.g}"/><circle cx="50" cy="56" r="20" fill="${K.w}"/><circle cx="50" cy="56" r="13" fill="${K.o}"/><circle cx="50" cy="56" r="5" fill="${K.s}"/><circle cx="80" cy="40" r="3.5" fill="${K.y}"/>`,
    mic:`<rect x="36" y="8" width="28" height="50" rx="14" fill="${K.o}" stroke="${K.s}" stroke-width="4"/><path d="M24 46c0 16 10 26 26 26s26-10 26-26" fill="none" stroke="${K.s}" stroke-width="6" stroke-linecap="round"/><path d="M50 72v16M36 90h28" stroke="${K.s}" stroke-width="6" stroke-linecap="round"/><path d="M42 24h16M42 34h16" stroke="${K.w}" stroke-width="3" opacity=".7"/>`,
    calendar:`<rect x="12" y="18" width="76" height="68" rx="9" fill="${K.w}" stroke="${K.s}" stroke-width="4"/><path d="M12 27a9 9 0 0 1 9-9h58a9 9 0 0 1 9 9v13H12z" fill="${K.o}"/><path d="M32 10v16M68 10v16" stroke="${K.s}" stroke-width="6" stroke-linecap="round"/><g fill="${K.g}" opacity=".6"><rect x="24" y="52" width="10" height="9" rx="2"/><rect x="45" y="52" width="10" height="9" rx="2"/><rect x="66" y="52" width="10" height="9" rx="2"/><rect x="24" y="68" width="10" height="9" rx="2"/><rect x="45" y="68" width="10" height="9" rx="2"/></g><rect x="66" y="68" width="10" height="9" rx="2" fill="${K.o}"/>`,
    play:`<circle cx="50" cy="50" r="40" fill="${K.o}" stroke="${K.s}" stroke-width="4"/><path d="M40 30l32 20-32 20z" fill="${K.w}"/>`,
    chat:`<path d="M12 18h76a6 6 0 0 1 6 6v38a6 6 0 0 1-6 6H48L28 86V68H12a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z" fill="${K.o}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><g fill="${K.w}"><circle cx="30" cy="43" r="5"/><circle cx="50" cy="43" r="5"/><circle cx="70" cy="43" r="5"/></g>`,
    cube:`<path d="M50 8l36 20v44L50 92 14 72V28z" fill="${K.lo}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M50 50L14 28M50 50l36-22M50 50v42" stroke="${K.s}" stroke-width="4"/><path d="M14 28l36 22v42L14 72z" fill="${K.o}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M86 28L50 50v42l36-20z" fill="${K.g}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/>`,
    vr:`<path d="M8 34a10 10 0 0 1 10-10h64a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H64l-8-10H44l-8 10H18A10 10 0 0 1 8 62z" fill="${K.s}"/><circle cx="30" cy="48" r="13" fill="${K.b}"/><circle cx="70" cy="48" r="13" fill="${K.b}"/><circle cx="30" cy="48" r="5" fill="${K.o}"/><circle cx="70" cy="48" r="5" fill="${K.o}"/><path d="M8 44H2M92 44h6" stroke="${K.g}" stroke-width="6" stroke-linecap="round"/>`,
    gear:`<circle cx="50" cy="50" r="32" fill="none" stroke="${K.s}" stroke-width="16" stroke-dasharray="10.5 10.5"/><circle cx="50" cy="50" r="28" fill="${K.s}"/><circle cx="50" cy="50" r="14" fill="${K.w}"/><circle cx="50" cy="50" r="6" fill="${K.o}"/>`,
    type:`<rect x="8" y="14" width="84" height="72" rx="10" fill="${K.l}"/><text x="50" y="66" text-anchor="middle" font-family="Roboto,Arial,sans-serif" font-weight="700" font-size="44" fill="${K.s}">A<tspan fill="${K.o}">a</tspan></text>`,
    folder:`<path d="M8 24a6 6 0 0 1 6-6h24l8 10h40a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="${K.lo}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M8 40h84v40a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="${K.o}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/>`,
    flag:`<path d="M24 10v82" stroke="${K.s}" stroke-width="7" stroke-linecap="round"/><path d="M28 14c14-8 24 6 38 0 8-4 14-4 20-2v38c-6-2-12-2-20 2-14 6-24-8-38 0z" fill="${K.o}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/>`,
    heart:`<path d="M50 88C20 66 8 48 8 32 8 20 17 12 28 12c9 0 17 5 22 13 5-8 13-13 22-13 11 0 20 8 20 20 0 16-12 34-42 56z" fill="${K.r}" stroke="${K.s}" stroke-width="4" stroke-linejoin="round"/><path d="M24 30c2-6 8-8 12-6" stroke="${K.w}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    chart:`<rect x="12" y="52" width="16" height="34" rx="3" fill="${K.lo}"/><rect x="36" y="34" width="16" height="52" rx="3" fill="${K.o}"/><rect x="60" y="16" width="16" height="70" rx="3" fill="${K.s}"/><path d="M8 90h84" stroke="${K.s}" stroke-width="5" stroke-linecap="round"/><path d="M14 38l24-14 22-8" stroke="${K.gr}" stroke-width="5" fill="none" stroke-linecap="round"/>`
  };
  const pic=spec=>{
    const it=spec.items, n=it.length, W=760, H=236, pad=14, gap=16, cw=(W-2*pad-gap*(n-1))/n; let g='';
    it.forEach((x,i)=>{
      const bx=pad+i*(cw+gap), cx=bx+cw/2, sc=1.55;
      g+=`<rect x="${bx}" y="${pad}" width="${cw}" height="${H-2*pad}" rx="18" fill="${i%2?'#eef0f4':'#fff3e8'}"/>`;
      g+=`<g transform="translate(${cx-50*sc} ${pad+16}) scale(${sc})">${ICON[x[0]]||''}</g>`;
      g+=tl(cx,H-pad-20,esc(x[1]),Math.max(10,Math.floor(cw/9.5)),16,K.s,700,'middle',18);
    });
    return svg(W,H,g);
  };
  return {map,spots,fig:figData,pic,ICON};
})();
