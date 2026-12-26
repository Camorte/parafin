import { categories } from './categories.ts';
import { contributors } from './contributors.ts';
import { images } from './images.ts';
import type { Article, Block } from './types.ts';

const p = (text: string): Block => ({ type: 'paragraph', text });
const h = (text: string): Block => ({ type: 'heading', text });
const q = (text: string, source?: string): Block => ({ type: 'quote', text, source });

export const featuredArticleSlug = 'korpset-som-nektet-a-tie';

export const articles: Article[] = [
  {
    slug: 'korpset-som-nektet-a-tie',
    language: 'nb',
    kind: 'Reportasje',
    title: 'Korpset som nektet å tie',
    summary:
      'De mistet øvingslokalet, dirigenten og halve besetningen. Så begynte de å øve midt i gata.',
    category: categories.musikk,
    credits: [
      { contributor: contributors.solveig, role: 'tekst' },
      { contributor: contributors.jonas, role: 'redaktør' },
    ],
    publishedAt: '2026-12-22T08:00:00+01:00',
    updatedAt: '2026-12-25T14:30:00+01:00',
    image: images.vagtparade,
    body: [
      p(
        'Klokka er kvart på seks, og det er allerede mørkt. Utenfor den stengte skolen står fjorten mennesker og blåser varme i munnstykkene. Ingen har bestemt at de skal møtes akkurat her. Det bare ble sånn, den høsten døra var låst og nøkkelen ikke passet lenger.',
      ),
      p(
        'Tubaen kommer sist, som alltid. Den har kjørt trikk. Når den endelig er på plass, teller noen til fire, og gata forandrer seg.',
      ),
      h('Et lokale for lite'),
      p(
        'Et korps trenger mer plass enn folk tror. Ikke bare til stolene, men til lyden. I tre år flyttet de fra gymsal til kjeller til kantine, og hvert sted var det noen som banket i veggen.',
      ),
      p(
        'Til slutt sto valget mellom å legge ned og å gå ut. De gikk ut. Den første kvelden spilte de tre marsjer for en hund og en mann med handlepose.',
      ),
      {
        type: 'quote',
        text: 'Folk åpnet vinduene. Vi trodde de ville be oss slutte, men de ble stående.',
        source: 'Klarinettist i korpset',
        style: 'highlighted',
      },
      h('Gata svarer'),
      p(
        'Nå kommer det folk hver tirsdag. Noen har med termos, andre har med barn som skulle vært i seng. En nabo har begynt å sette ut lykter langs fortauet, så musikerne kan se notene.',
      ),
      {
        type: 'image',
        image: images.sekkepipe,
        size: 'wide',
      },
      p(
        'Det spilles feil, og det gjør ingenting. Kulda trekker stemmingen nedover, og hanskene gjør fingrene trege. Men lyden bærer mellom husveggene på en måte ingen øvingssal kunne gitt dem.',
      ),
      p(
        'Skolen har siden tilbudt dem rommet tilbake. De sa ja takk, og bruker det til å oppbevare noter. Øvelsene holder de ute.',
      ),
    ],
  },
  {
    slug: 'nar-snoen-slipper',
    language: 'nb',
    kind: 'Essay',
    title: 'Når snøen slipper',
    summary: 'Tøvær er den styggeste tida på året. Derfor burde vi se nøyere på den.',
    category: categories.kunst,
    credits: [{ contributor: contributors.ylva, role: 'tekst' }],
    publishedAt: '2026-12-20T09:00:00+01:00',
    image: images.tobrud,
    body: [
      p(
        'Det finnes tusen bilder av nysnø og nesten like mange av vår. Tida mellom dem får sjelden være med. Da er landskapet brunt, vått og halvferdig, og vi går med blikket ned for å slippe å tråkke i det.',
      ),
      p(
        'Men se på gjerdet i bildet over. Det har stått imot noe hele vinteren og er blitt skjevt av det. Snøen trekker seg tilbake, og nå kan vi se hva den har gjort.',
      ),
      h('Det halvferdige'),
      p(
        'Kunst som liker det halvferdige, ber oss om tålmodighet. Den lover ikke at det blir finere. Den sier bare at dette også er et sted, og at noen har stått her lenge nok til å male det.',
      ),
      q('Et landskap i tøvær later ikke som om det er noe annet.'),
      p(
        'Kanskje er det derfor slike bilder blir hos oss. De ligner mer på en vanlig tirsdag enn på en ferie, og de fleste dagene våre er tirsdager.',
      ),
    ],
  },
  {
    slug: 'sufflorens-siste-kveld',
    language: 'nb',
    kind: 'Intervju',
    title: 'Sufflørens siste kveld',
    summary: 'I førti år har hun kunnet alle replikkene. Ingen i salen har noen gang sett henne.',
    category: categories.scene,
    credits: [{ contributor: contributors.amina, role: 'tekst' }],
    publishedAt: '2026-12-18T10:00:00+01:00',
    updatedAt: '2026-12-19T12:15:00+01:00',
    image: images.teater,
    body: [
      p(
        'Hun vil helst ikke ha navnet sitt på trykk. Det ville vært feil, mener hun, etter et helt yrkesliv der poenget var å ikke bli lagt merke til.',
      ),
      p(
        'Plassen hennes er et trangt hull foran på scenen, med en lampe, et manus og en pute hun har sydd selv. Herfra har hun sett flere sko enn ansikter.',
      ),
      h('Pausen som ikke er en pause'),
      p(
        'Det vanskeligste er ikke å huske teksten. Det er å høre forskjell på en skuespiller som tenker, og en som har glemt. Kommer du for tidlig, ødelegger du øyeblikket. Kommer du for sent, er det borte.',
      ),
      q('Jeg lytter på pusten. Den som har glemt, slutter å puste.', 'Suffløren'),
      p(
        'Hva hun skal gjøre etterpå? Hun skal sitte i salen, på femte rad, og se en hel forestilling forfra. Hun gruer seg litt. Hun er redd for å si replikkene høyt.',
      ),
    ],
  },
  {
    slug: 'en-lampe-er-nok',
    language: 'nb',
    kind: 'Kommentar',
    title: 'Én lampe er nok',
    summary: 'Moderne filmer er blitt så mørke at vi klager. Problemet er ikke mørket.',
    category: categories.film,
    credits: [{ contributor: contributors.tor, role: 'tekst' }],
    publishedAt: '2026-12-16T07:30:00+01:00',
    image: images.aftenpassiar,
    body: [
      p(
        'Alle har opplevd det: Du trekker for gardinene, skrur opp lysstyrken og ser fremdeles bare ditt eget speilbilde i skjermen. Et sted der inne foregår det visst et slag.',
      ),
      p(
        'Det er lett å skylde på mørket. Men malere har arbeidet med nesten svarte flater i århundrer uten at vi har myst av den grunn. De visste hvor lampa sto.',
      ),
      h('Lys som forteller'),
      p(
        'Én lyskilde gir rommet et sentrum. Vi ser hvem som sitter nær, hvem som har trukket seg unna, og hvem som reiser seg for å gå. Mørket rundt blir ikke et hull, men et sted noen kan komme fra.',
      ),
      p(
        'Når alt er like mørkt, forsvinner den informasjonen. Da er ikke bildet dristig. Det er bare vanskelig å se.',
      ),
    ],
  },
  {
    slug: 'den-som-leser-er-et-annet-sted',
    language: 'nb',
    kind: 'Essay',
    title: 'Den som leser, er et annet sted',
    summary: 'Hva ser vi egentlig etter når vi ser på et menneske med en bok?',
    category: categories.litteratur,
    credits: [{ contributor: contributors.jonas, role: 'tekst' }],
    publishedAt: '2026-12-14T09:00:00+01:00',
    image: images.lesende,
    body: [
      p(
        'Et menneske som leser, er til stede og fraværende samtidig. Kroppen sitter i stolen. Resten har gått, og vi vet ikke når den kommer tilbake.',
      ),
      p(
        'Kanskje er det derfor malere alltid har likt lesere. De sitter stille, de poserer ikke, og de har glemt at noen ser på dem.',
      ),
      h('Å bli forstyrret'),
      p(
        'Barn vet nøyaktig når en voksen leser. Det er da spørsmålene kommer. Ikke fordi de haster, men fordi det er uutholdelig at noen du er glad i, kan være så langt borte i samme rom.',
      ),
      q('Hver leser har en dør som bare kan åpnes innenfra.'),
      { type: 'image', image: images.goldschmidt },
      p('Den beste gaven du kan gi noen til jul, er altså ikke boka. Det er timen etterpå.'),
    ],
  },
  {
    slug: 'stua-som-konsertsal',
    language: 'nb',
    kind: 'Reportasje',
    title: 'Stua som konsertsal',
    summary: 'Sofaen skyves til side, naboene ringer på. Huskonserten er tilbake.',
    category: categories.musikk,
    credits: [{ contributor: contributors.amina, role: 'tekst' }],
    publishedAt: '2026-12-11T11:00:00+01:00',
    image: images.duett,
    body: [
      p(
        'Tjueto mennesker har tatt av seg skoene i gangen. Det er kanskje det første som skiller denne konserten fra andre: Alle er i sokkelesten.',
      ),
      p(
        'Sangeren står så nær at de på første rad trekker inn beina. Det finnes ingen scene, og heller ikke noe sted å gjemme seg, for noen av dem.',
      ),
      h('Nær nok til å høre feilene'),
      p(
        'Verten har holdt på i to år. Hun begynte fordi hun savnet å høre musikk uten forsterker. Nå er det venteliste, og naboen under har fått fast plass ved vinduet.',
      ),
      q('I en stue kan du ikke klappe høflig. Folk ser deg.', 'Verten'),
    ],
  },
  {
    slug: 'hun-som-gar-fra-oss',
    language: 'nb',
    layout: 'feature',
    kind: 'Essay',
    title: 'Hun som går fra oss',
    summary: 'Ryggen er det ærligste portrettet. En tur langs vannet med en ukjent kvinne.',
    category: categories.kunst,
    credits: [{ contributor: contributors.solveig, role: 'tekst' }],
    publishedAt: '2026-12-08T09:00:00+01:00',
    updatedAt: '2026-12-10T16:40:00+01:00',
    image: images.strand,
    body: [
      p(
        'Vi får aldri vite hvordan hun ser ut. Hun har snudd seg mot vannet, og maleren har latt henne være i fred.',
      ),
      p(
        'Et ansikt forteller deg hva du skal føle. En rygg gjør ikke det. Den lar deg stå der med dine egne gjetninger: Venter hun på noen, eller har hun endelig sluttet å vente?',
      ),
      h('Å se det hun ser'),
      p(
        'Når noen står med ryggen til i et bilde, låner vi øynene deres. Vi ser ikke lenger på henne, men sammen med henne. Det er en uvanlig høflig måte å bli invitert inn på.',
      ),
    ],
  },
  {
    slug: 'teater-uten-tak',
    language: 'nb',
    kind: 'Kommentar',
    title: 'Teater uten tak',
    summary: 'Regnet er med i forestillingen, enten regissøren vil eller ikke.',
    category: categories.scene,
    credits: [{ contributor: contributors.ylva, role: 'tekst' }],
    publishedAt: '2026-12-05T08:00:00+01:00',
    image: images.tusculum,
    body: [
      p(
        'Hver sommer skjer det samme. Publikum kommer med sitteunderlag, regnponcho og en tro på værmeldingen som grenser til det religiøse.',
      ),
      p(
        'Så begynner det å dryppe i andre akt, og noe rart skjer: Ingen går. Vi trekker hettene opp og rykker nærmere. Fra da av er vi ikke bare publikum, vi er folk som har vært med på noe.',
      ),
      h('Himmelen spiller med'),
      p(
        'Ute kan ingen bestemme lyset. Sola går ned når den vil, og måkene har ingen respekt for monologer. Det tvinger skuespillerne til å være der de faktisk er.',
      ),
      p('Vi burde bygge færre saler. Eller i det minste åpne et vindu.'),
    ],
  },
  {
    slug: 'til-forsvar-for-solnedgangen',
    language: 'nb',
    kind: 'Essay',
    title: 'Til forsvar for solnedgangen',
    summary: 'Filmens mest brukte klisjé virker fremdeles. Det er på tide å innrømme det.',
    category: categories.film,
    credits: [{ contributor: contributors.tor, role: 'tekst' }],
    publishedAt: '2026-12-02T09:00:00+01:00',
    image: images.aftenstemning,
    body: [
      p(
        'Kritikere har ledd av solnedgangen lenge. Den er billig, sier vi. Den gjør jobben for regissøren.',
      ),
      p(
        'Likevel blir det stille i salen hver gang. Det er kanskje fordi solnedgangen er det eneste i filmen vi alle har sett i virkeligheten.',
      ),
      h('Klokka alle kan lese'),
      p(
        'Lavt lys betyr at tida er i ferd med å gå ut. Du trenger ingen replikk for å forstå det. Den som skal si noe viktig, må si det nå.',
      ),
      p('Så la dem ri inn i den. Vi andre blir sittende til teksten er ferdig.'),
    ],
  },
  {
    slug: 'kunsten-a-spille-darlig-sammen',
    language: 'nb',
    kind: 'Essay',
    title: 'Kunsten å spille dårlig sammen',
    summary: 'Amatørmusikken er ikke en dårligere versjon av den profesjonelle. Den er noe annet.',
    category: categories.musikk,
    credits: [{ contributor: contributors.jonas, role: 'tekst' }],
    publishedAt: '2026-11-27T09:00:00+01:00',
    image: images.sekkepipe,
    body: [
      p(
        'Fire stykker sitter rundt et noteark. Én er foran, én er bak, og to er uenige om hvor de er. Alle er lykkelige.',
      ),
      p(
        'Vi har vent oss til at musikk er noe andre gjør, helst feilfritt. Men i det meste av historien var det slik du fikk høre en sang: Du måtte synge den selv.',
      ),
      h('Lytt til den andre'),
      p(
        'Å spille sammen er å justere seg hele tida. Du kan ikke vinne. Det er kanskje den siste sosiale aktiviteten der det å ha rett ikke hjelper.',
      ),
    ],
  },
  {
    slug: 'stillheten-etter-siste-tone',
    language: 'nb',
    kind: 'Kommentar',
    title: 'Stillheten etter siste tone',
    summary: 'Den som klapper først, vinner ingenting. En bønn om tre sekunder til.',
    category: categories.musikk,
    credits: [{ contributor: contributors.ylva, role: 'tekst' }],
    publishedAt: '2026-11-19T09:00:00+01:00',
    image: images.musikkselskap,
    body: [
      p('Buen løftes, og tonen henger fortsatt i rommet. Så kommer det, fra rad fjorten: «Bravo!»'),
      p(
        'Han mener det godt. Men musikken var ikke ferdig. Den siste tonen trenger tid på å forsvinne, og de sekundene er en del av stykket.',
      ),
      h('Tre sekunder'),
      p(
        'Prøv neste gang. Tell sakte til tre før hendene møtes. Du kommer til å høre rommet, de andre og deg selv. Så kan du klappe så hardt du vil.',
      ),
    ],
  },
  {
    slug: 'blatt-som-ingenting-annet',
    language: 'nb',
    layout: 'feature',
    kind: 'Anmeldelse',
    title: 'Blått som ingenting annet',
    summary: 'En liten utstilling i én farge viser hvor mye som får plass i et kvarter.',
    category: categories.kunst,
    credits: [{ contributor: contributors.amina, role: 'tekst' }],
    publishedAt: '2026-11-12T09:00:00+01:00',
    image: images.maneskin,
    body: [
      p(
        'Det er bare ni bilder, og alle er blå. Det høres ut som en spøk, men etter noen minutter begynner øynene å skille. Ett er kaldt, ett er nesten grønt, og ett har noe rosa i seg som du ikke er sikker på om du ser.',
      ),
      p(
        'Utstillingen er hengt etter klokkeslett, fra skumring til natt. Du går gjennom et kvarter i virkeligheten på omtrent like lang tid.',
      ),
      h('Verdt turen'),
      p(
        'Tekstene på veggen er for lange, og belysningen i det siste rommet er for hard. Men gå likevel, og gå alene.',
      ),
    ],
  },
  {
    slug: 'boka-som-aldri-blir-ferdig',
    language: 'nb',
    kind: 'Kommentar',
    title: 'Boka som aldri blir ferdig',
    summary: 'Den har ligget på nattbordet i fire år. Det er et forhold, ikke et nederlag.',
    category: categories.litteratur,
    credits: [{ contributor: contributors.solveig, role: 'tekst' }],
    publishedAt: '2026-11-05T09:00:00+01:00',
    image: images.goldschmidt,
    body: [
      p(
        'Jeg er på side 214. Det har jeg vært siden påsken 2023. Bokmerket er en kvittering, og blekket er borte.',
      ),
      p(
        'Hver gang jeg rydder, tar jeg boka opp, leser en halv side og legger den tilbake. Vi vet begge hvordan dette går.',
      ),
      h('Å slippe å bli ferdig'),
      p(
        'En ferdiglest bok hører til i hylla. En ulest bok er et løfte. Den halvleste er noe tredje: et sted du fortsatt har nøkkelen til.',
      ),
    ],
  },
];
