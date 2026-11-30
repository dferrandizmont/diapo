# Política de privacitat

*Última actualització: 2026-11-20 · S'aplica a Diapo per a Android i iOS, en totes les versions.*

Diapo és una càmera de pel·lícula: tries una pel·lícula, la veus en directe al visor i dispares. És gratuïta, funciona sense connexió i tot el que fa passa al teu dispositiu. Aquesta política explica en poques paraules quines dades es tracten, quines no i quins drets tens.

## Qui és el responsable

Responsable del tractament: Daniel Mont Ferrandiz. Contacte: diapo@mainshai.com.

A la pràctica, el responsable no rep cap dada teva a través de l'app: l'app no es comunica amb ningú, llevat de demanar a la botiga la seva finestra de valoració (vegeu «Valoracions a la botiga»), i aquesta petició no porta dades teves. Només rep el que tu decideixis enviar-li per correu (vegeu «Si ens escrius»). Si ens escrius, Cloudflare reenvia el missatge a Gmail i en desem una còpia a Proton. Resend envia la nostra resposta sense seguiment d'obertures ni de clics i en conserva una còpia i el registre de lliurament. Ho indiquem perquè sàpigues a qui adreçar-te.

## Quines dades es tracten i quines no

Tot el tractament que fa l'app passa al teu dispositiu i el decideixes tu.

| Dades | Per a què | On es queden |
| --- | --- | --- |
| Imatge de la càmera | Mostrar el visor amb la pel·lícula aplicada i fer la foto | En memòria mentre fas servir la càmera. Les fotos que fas es desen a la teva galeria (Android: carpeta `Pictures/Diapo`; iOS: un àlbum propi) a resolució completa i sense marca d'aigua. |
| Original sense pel·lícula (opcional) | Si actives «Desa també l'original», conservar a més la foto tal com la va fer la càmera | A la teva galeria, a la carpeta `Pictures/Diapo/Originales` (a l'iPhone, a l'àlbum «Diapo Originales» de Fotos; si iOS no deixa crear l'àlbum, la foto queda igualment a la teva fototeca). Ve desactivat. |
| Metadades de la foto (EXIF) | Que la foto conservi la data i les dades de la càmera (model, exposició, obertura, ISO), com qualsevol foto del mòbil | Dins del fitxer de la foto, a la teva galeria. La ubicació només s'escriu si actives «Desa la ubicació» (fila següent). Si no, l'app no l'escriu i, si la foto d'origen porta coordenades GPS (per exemple, una foto que importes), se'n treuen. |
| Ubicació (opcional) | Si actives «Desa la ubicació», anotar a cada foto el lloc on la vas fer, com fa la càmera del mòbil | L'app demana la posició al sistema d'ubicació del mòbil (GPS, o xarxes wifi i antenes properes) només mentre el visor és obert a la pantalla, mai en segon pla, i l'escriu a les metadades de la foto (i del seu original, si el deses), a la teva galeria. Com calcula el sistema aquesta posició depèn dels ajustos d'ubicació del teu mòbil, no de l'app. Si el mòbil no dona una posició recent, la foto es desa sense ubicació. En un rodet sense revelar, les coordenades es guarden xifrades amb la foto fins al revelat. Si importes fotos amb l'opció activada, es conserven les coordenades que ja portava la foto; l'app no hi afegeix la teva posició. Ve desactivat. Tingues en compte que qui rebi una foto amb ubicació pot veure on es va fer. |
| Registre de les teves fotos | Mostrar la teva galeria dins de l'app: quines fotos vas fer, amb quina pel·lícula, en quina data i en quin rodet | En una base de dades a l'emmagatzematge privat de l'app. Hi guarda la referència a cada foto, no una còpia. |
| Fotos d'un rodet sense revelar | Guardar-les fins que el rodet es reveli, també en el mode d'un sol ús | Xifrades (AES-256) a l'emmagatzematge privat de l'app, que cap altra app no pot llegir, amb la clau protegida pel magatzem segur del sistema. Quan el rodet es revela passen a la teva galeria i s'esborren de l'emmagatzematge xifrat. Mai no hi arriben abans. |
| Fotos que importes | Aplicar-hi una pel·lícula, si tries «Revela fotos del mòbil» | Les tries tu al selector de fotos del sistema, i l'app només rep aquestes. Es copien un moment a la seva memòria cau per processar-les i la còpia s'esborra després. El resultat es desa a la teva galeria com una foto nova; l'original no es toca. |
| Configuració | Recordar les teves preferències (reixeta, nivell, sons, estil de data, idioma, tema, pel·lícula per defecte) i els ajustos fins de cada pel·lícula | A l'emmagatzematge privat de l'app. Si fas servir «Exporta els ajustos», també se'n desa una còpia en un fitxer, al lloc que triïs amb el selector del sistema; la còpia no conté fotos ni ubicacions. Importar una còpia no activa mai la ubicació ni l'original. |
| Inclinació del mòbil | Dibuixar el nivell de l'horitzó al visor, si l'actives | Es llegeix de l'acceleròmetre mentre el visor és obert i no es guarda. Ve desactivat. |

El que l'app **no fa**:

- No té comptes ni registre, i no et demana cap dada personal.
- No es connecta a internet. Les versions publicades no declaren el permís de xarxa d'Android (`INTERNET`), de manera que no poden connectar-se a internet. El codi de l'app és obert (https://github.com/dferrandizmont/diapo), així que qualsevol ho pot comprovar al seu manifest d'Android. iOS no té un permís de xarxa que una app pugui deixar de declarar, de manera que allà no hi ha aquesta garantia del sistema; però la versió d'iOS tampoc no conté codi que es connecti a internet (la finestra de valoració la mostra i la gestiona iOS), i qualsevol ho pot comprovar al mateix codi obert. No hi ha analítica, informes d'errors, rastrejadors ni publicitat a l'app; el que passa amb les nostres respostes de correu s'explica a «Si ens escrius».
- No fa servir el micròfon. Només fa servir la ubicació si actives «Desa la ubicació», i mai en segon pla.
- No recorre la teva galeria: només veu les fotos que ella mateixa ha desat i les que tries en importar.
- No comparteix dades amb ningú. Si toques Comparteix, la foto es lliura a l'app que triïs mitjançant el menú del sistema; a partir d'aquí s'aplica la política d'aquella app. Si valores l'app, la teva valoració la rep la botiga directament, no nosaltres.

## Permisos i per a què serveixen

- **Càmera:** només per mostrar el visor i fer fotos. Sense aquest permís la càmera no pot funcionar.
- **Ubicació (opcional):** només es demana quan actives «Desa la ubicació». Pots concedir la ubicació aproximada en lloc de l'exacta, i aleshores les fotos porten una posició aproximada. L'app no la fa servir mai en segon pla. Si retires el permís, deixa de desar la ubicació.
- **Galeria:** per desar les fotos. A Android 10 o superior no cal cap permís: es desen a través del magatzem multimèdia del sistema, i l'app només pot veure i esborrar les fotos que ella mateixa ha desat. A Android 8 i 9 es demana el permís d'emmagatzematge clàssic, per escriure les fotos i tornar a llegir les seves. Aquest permís dona accés tècnic a tot l'emmagatzematge compartit, però l'app només escriu i llegeix la seva pròpia carpeta. A l'iPhone, iOS et demana accés a Fotos la primera vegada que deses una foto. El pots donar complet o limitat. L'accés complet permetria tècnicament llegir tota la fototeca, però en tots dos casos l'app només obre les fotos que ella mateixa ha desat, per mostrar-les, compartir-les o esborrar-les, i amb aquest accés no en llegeix cap altra. Si el rebutges, l'app no pot desar fotos.
- **Importar fotos:** no necessita cap permís. Fa servir el selector de fotos del sistema, que només lliura a l'app les fotos que tries.
- **Notificacions:** per avisar-te que el rodet és a punt per revelar. Són notificacions locals, programades per l'app al teu dispositiu; no hi ha cap servei de notificacions extern. Si les rebutges, no rebràs l'avís, però podràs revelar el rodet des de l'app quan sigui a punt.
- **Executar en iniciar (Android):** per tornar a programar l'avís del rodet si reinicies el mòbil. No fa res més.

## Valoracions a la botiga

De tant en tant, després de revelar el teu primer rodet o de compartir un full de contactes, Diapo pot demanar a la botiga (Google Play o, a l'iPhone, l'App Store) que et mostri la seva finestra per valorar l'app. És la botiga qui decideix si la mostra, i l'app no ho demana més de tres vegades. També pots obrir la fitxa de Diapo a la botiga des de Configuració › Quant a › «Valora Diapo». Per fer-ho, a Android l'app inclou la biblioteca de valoracions de Google Play (Play Core) i les biblioteques dels serveis de Google Play en què es basa; a l'iPhone fa servir la funció del sistema.

Diapo només indica a la botiga de quina app es tracta: no li passa les teves fotos ni cap altra dada teva, i no sap si has valorat ni què has escrit. A Android la finestra la mostra l'app de la botiga, i a l'iPhone el mateix iOS; són ells els que es connecten a internet, no Diapo. La teva puntuació i la teva ressenya les escrius en aquesta finestra i les rep Google o Apple, amb el teu compte de la botiga i segons les seves condicions. Les pots esborrar des del teu compte de la botiga.

Per decidir quan preguntar, l'app desa al seu emmagatzematge privat quin dia la vas obrir per primera vegada, quants dies diferents l'has obert, quantes vegades ha demanat la valoració i quan i amb quina versió ho va fer l'última vegada. Aquests comptadors no surten del mòbil: no van a la còpia de configuració que exportes ni a les còpies de seguretat del sistema, de les quals Diapo exclou les seves dades privades (vegeu «Còpies de seguretat»), i s'esborren en desinstal·lar l'app o esborrar-ne les dades.

## Esborrar fotos

Si esborres una foto des de la galeria de l'app, s'esborra també de la galeria del sistema, i amb ella el seu original si el vas desar; si no es pot esborrar, l'app t'avisa que continua a la carpeta `Originales` (a l'iPhone, a l'àlbum «Diapo Originales»). Android et pot demanar que ho confirmis; a l'iPhone, iOS t'ho demana sempre, i la foto passa a les eliminades recentment de Fotos, on iOS la conserva fins a 30 dies abans d'esborrar-la del tot. Les fotos que l'app no ha desat no es poden esborrar des de l'app.

## Conservació i esborrat

Les teves fotos són a la teva galeria i les gestiones tu. La configuració, el registre de les teves fotos i les fotos de rodets sense revelar viuen a l'emmagatzematge privat de l'app. Si desinstal·les l'app o n'esborres les dades, tot això es perd i **les fotos de rodets sense revelar es perden sense possibilitat de recuperar-les**. Les fotos ja revelades o ja desades a la galeria no es toquen.

Si una foto no es pot acabar de desar (per exemple, perquè l'app es va tancar a mig procés), es queda a la memòria cau privada de l'app i es torna a intentar la propera vegada que l'obris. Després de tres intents ja no es torna a provar i el fitxer s'hi queda fins que esborris la memòria cau o les dades de l'app. Durant la captura i el revelat d'un rodet hi ha una còpia temporal sense xifrar en aquesta memòria cau, que s'esborra en acabar.

## Còpies de seguretat

Les fotos de la teva galeria segueixen les còpies de seguretat que tinguis configurades al dispositiu (Google Fotos, iCloud o altres); això ho decideixes tu, no l'app. Les dades privades de l'app (configuració, registre de fotos, comptadors de valoració i fotos de rodets sense revelar amb la seva clau) queden excloses de les còpies de seguretat al núvol i de la transferència a un mòbil nou: la clau només existeix en aquest dispositiu, de manera que en un mòbil nou l'app comença de zero.

## Si ens escrius

Si escrius a diapo@mainshai.com, fem servir la teva adreça de correu, el teu nom si el poses i el que ens expliquis per contestar-te i resoldre el que ens preguntes. Si exerceixes un dret de protecció de dades, tractem la teva sol·licitud per complir les obligacions que ens imposa el RGPD (art. 6.1.c). Si hem de conservar una conversa per una reclamació, ho fem pel nostre interès legítim a presentar-la, fer-la valer o defensar-nos-en (art. 6.1.f), durant el temps que calgui. No cal que ens enviïs fotos ni altres dades personals: per avisar-nos d'un error, n'hi ha prou que ens expliquis què vas fer, què va passar i quin model de mòbil tens.

Pel camí hi intervenen aquests proveïdors:

- **Cloudflare** (Cloudflare, Inc., Estats Units) rep el missatge al nostre domini i el reenvia a l'instant a la nostra bústia de Gmail. No desa el missatge, però sí un registre tècnic del reenviament (remitent, destinatari, assumpte, data i resultat). El conserva durant el termini que fixa el seu servei, que no hem pogut confirmar, igual que les opcions per esborrar-lo; si ens demanes la supressió, també traslladarem la sol·licitud a Cloudflare i t'informarem del resultat.
- **Google** (Gmail; Google Ireland Limited) és la bústia on llegim el teu missatge, et responem i desem la conversa.
- **Proton** (Proton AG, Suïssa) desa una còpia dels missatges que rebem, com a reserva. Des d'allà no responem.
- **Resend** (Plus Five Five, Inc., Estats Units) envia les nostres respostes, de manera que en tracta el contingut. Les envia des dels seus servidors d'Irlanda, però desa les dades als Estats Units: una còpia de cada resposta (que pot incloure el teu missatge, si va citat a sota) i el registre de l'enviament (destinatari, assumpte, data i si es va lliurar). Segons Resend, conserva cada resposta i el registre de l'enviament durant 30 dies des que s'envia, i les seves còpies de seguretat es conserven durant set dies. Tenim desactivat el seguiment d'obertures i de clics: les nostres respostes no porten cap imatge de seguiment i no se'n canvien els enllaços. Resend fa servir els seus propis subencarregats (per exemple, Amazon Web Services per a l'enviament), als Estats Units; la llista és a https://resend.com/legal/subprocessors.

**Brevo, fins al 20 de novembre de 2026.** Fins a aquesta data, aquesta política deia que les respostes sortien per Brevo (Sendinblue SAS, que opera com a Brevo, França), que afegeix als correus una imatge invisible (un píxel) que registra si s'obren i canvia els enllaços per uns altres de seus que registren si es premen. Abans del canvi a Resend, des de diapo@mainshai.com només es van enviar per Brevo proves del titular, cap resposta a qui ens hagués escrit. Brevo conserva el registre d'aquestes proves i l'esborra automàticament dotze mesos després de cada enviament (l'esborrament pot trigar fins a un dia més). Demanarem a Brevo que esborri abans aquest historial i tancarem el compte.

Cloudflare i Google poden tractar aquestes dades als Estats Units. Cloudflare, Inc. i Google LLC estan adherides al Marc de Privacitat de Dades UE-EUA (Data Privacy Framework; decisió d'adequació de la Comissió Europea de 10 de juliol de 2023), i l'acord de tractament de dades de Cloudflare inclou a més clàusules contractuals tipus. Proton és a Suïssa, país amb decisió d'adequació de la Comissió Europea. Resend tracta les respostes com a encarregat del tractament, amb l'acord de tractament de dades (art. 28 del RGPD) que s'aplica a tots els seus comptes (https://resend.com/legal/dpa), i les desa amb el seu registre als Estats Units, encara que l'enviament surti d'Irlanda; aquesta transferència s'empara en l'adhesió de Resend al Marc de Privacitat de Dades UE-EUA i en les clàusules contractuals tipus de la Comissió Europea (mòdul 2) que incorpora aquest acord; també ens pots demanar informació al correu de contacte. Brevo, el servei previst fins al 20 de novembre de 2026, és una empresa francesa i, segons la seva documentació, allotja les dades a la Unió Europea.

Desem la conversa a Gmail i la còpia a Proton com a màxim un any des de l'últim missatge de la conversa, llevat que hàgim de conservar-les més temps per atendre una reclamació. Fem una neteja cada tres mesos i en cadascuna esborrem el que compliria l'any abans de la següent. Segons Resend, conserva cada resposta i el registre de l'enviament durant 30 dies des que s'envia, i les seves còpies de seguretat es conserven durant set dies. Quan escaigui la supressió, esborrem els missatges de Gmail i Proton i demanem a Resend que esborri les respostes i els registres d'enviament que encara conservi (només es pot fer demanant-ho al seu servei d'ajuda). Si hem de conservar alguna dada, t'explicarem quina i per què.

## Base jurídica

El tractament de l'app passa al teu dispositiu, per decisió teva, quan la fas servir. En els termes del Reglament (UE) 2016/679, Reglament General de Protecció de Dades (RGPD), i de la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (Llei orgànica de protecció de dades i garantia dels drets digitals, LOPDGDD), el responsable no recull, emmagatzema ni accedeix a dades personals teves a través de l'app. Si ens escrius, tractem la teva adreça i el teu missatge per respondre't, sobre la base de la teva sol·licitud i del nostre interès legítim a atendre-la (article 6.1.f del RGPD). Si exerceixes un dret de protecció de dades, tractem la teva sol·licitud per complir les obligacions que ens imposa el RGPD (article 6.1.c); si hem de conservar una conversa per una reclamació, ho fem pel nostre interès legítim a presentar-la, fer-la valer o defensar-nos-en (article 6.1.f), durant el temps que calgui.

## Els teus drets

Tens dret a accedir a les teves dades, rectificar-les, suprimir-les, limitar-ne el tractament o oposar-t'hi, i a la portabilitat. Les dades que tracta l'app no les té el responsable, de manera que sobre aquestes dades no pot atendre aquestes sol·licituds: tot és al teu dispositiu i ho controles directament (esborrar fotos des de la galeria, esborrar les dades de l'app, desinstal·lar, desactivar «Desa la ubicació» o retirar el permís; la ubicació ja escrita en una foto s'hi queda fins que esborris la foto). Sobre els correus que ens hagis enviat, pots exercir aquests drets escrivint a diapo@mainshai.com, i et respondrem en el termini d'un mes. Els drets sobre una valoració publicada s'exerceixen davant la botiga (Google o Apple).

Si consideres que els teus drets no es respecten, pots reclamar davant l'Agencia Española de Protección de Datos (Agència Espanyola de Protecció de Dades, AEPD), www.aepd.es, o davant l'autoritat de control del teu país.

## Menors

L'app no està dirigida a menors, però sabem que moltes famílies fotografien els seus fills. Per això ho diem sense embuts: les fotos que fas no surten del teu dispositiu; l'app no les analitza ni les envia enlloc. Un cop a la teva galeria, depenen dels permisos que donis a altres apps i de les teves còpies de seguretat. L'app no recull dades de ningú, menors inclosos. Si actives «Desa la ubicació», recorda que la foto porta el lloc on es va fer quan la comparteixes.

## Canvis

Si l'app canvia de manera que afecti aquesta política (per exemple, si algun dia enviés informes d'errors o incorporés publicitat), l'actualitzarem abans de publicar aquella versió i ho indicarem a les notes de la versió. La versió vigent és sempre a l'app i a diapo.mainshai.com.

## Contacte

Daniel Mont Ferrandiz · diapo@mainshai.com
