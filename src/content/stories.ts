import { contributors } from './contributors.ts';
import type { Story } from './types.ts';

export const stories: Story[] = [
  {
    slug: 'fyret-pa-ytterholmen',
    language: 'nb',
    form: 'Roman',
    title: 'Fyret på Ytterholmen',
    summary:
      'Når fyret automatiseres, blir den siste fyrvokteren igjen på øya. Så begynner noen å svare på lyset.',
    author: contributors.jonas,
    publishedAt: '2026-12-15T09:00:00+01:00',
    pages: 312,
    isExcerpt: true,
    spine: 'red',
    chapters: [
      {
        title: 'Den siste båten',
        paragraphs: [
          'De kom for å hente ham en torsdag. Han hadde kokt kaffe til fire, for det pleide å være fire, men det var bare én mann i båten, og han var ung og ville ikke ha.',
          '«Du har fått brevet», sa den unge mannen.',
          '«Jeg har fått mange brev», sa Anton.',
          'De så opp på tårnet begge to. Lyset gikk rundt, som det hadde gjort hver natt siden før noen av dem var født. Forskjellen var at det nå gjorde det helt av seg selv.',
          'Båten dro igjen uten ham. Anton drakk kaffen, alle fire koppene, og skrev i loggen: Vind fra sørvest. God sikt. Ingen skip.',
        ],
      },
      {
        title: 'Svaret',
        paragraphs: [
          'Det var den niende natta han så det. Først trodde han det var en stjerne som sto for lavt. Så blinket den.',
          'To korte, én lang. En pause. To korte, én lang.',
          'Det fantes ikke noe land i den retningen. Det visste han, for han hadde sett på kartet hver kveld i trettien år. Der ute var det bare blått papir.',
          'Han gikk ned trappa, alle hundre og tolv trinnene, og hentet lykta.',
        ],
      },
    ],
  },
  {
    slug: 'nokkelen-under-matta',
    language: 'nb',
    form: 'Novelle',
    title: 'Nøkkelen under matta',
    summary: 'En kvinne låser seg inn i barndomshjemmet. Noen andre bor der nå.',
    author: contributors.solveig,
    publishedAt: '2026-12-12T09:00:00+01:00',
    pages: 14,
    isExcerpt: false,
    spine: 'brass',
    chapters: [
      {
        paragraphs: [
          'Nøkkelen lå fremdeles under matta. Det var det som gjorde det. Hadde den ikke ligget der, ville hun gått ned igjen til bilen og kjørt hjem.',
          'Gangen luktet av andre menneskers middag. På knaggen der farens frakk pleide å henge, hang en liten gul regnjakke.',
          'Hun tok av seg skoene. Hun visste ikke hvorfor. Hun hadde alltid tatt av seg skoene her.',
          'På kjøkkenet satt en gutt på seks, kanskje sju, og spiste brødskive. Han så på henne uten å bli redd.',
          '«Er du hun som bodde her før?» sa han.',
          '«Hvordan vet du det?»',
          'Han pekte på dørkarmen. Der sto strekene, alle sammen, med blyant og dato. Navnet hennes øverst. Og ved siden av, i en annen farge, begynte en ny rekke.',
          '«Jeg er høyere enn deg», sa gutten. «Da du var seks.»',
          'Hun bøyde seg ned og så etter. Han hadde rett. Med nesten to centimeter.',
        ],
      },
    ],
  },
  {
    slug: 'sju-dikt-om-regn',
    language: 'nb',
    form: 'Dikt',
    title: 'Sju dikt om regn',
    summary: 'En uke med dårlig vær, ett dikt for hver dag.',
    author: contributors.ylva,
    publishedAt: '2026-12-06T09:00:00+01:00',
    pages: 28,
    isExcerpt: true,
    spine: 'sky',
    chapters: [
      {
        title: 'Mandag',
        paragraphs: ['Det begynner forsiktig,\nsom en som banker på\nog håper at ingen er hjemme.'],
      },
      {
        title: 'Tirsdag',
        paragraphs: ['Paraplyene går forbi.\nUnder hver av dem\net lite, tørt rom\nmed én beboer.'],
      },
      {
        title: 'Onsdag',
        paragraphs: ['I dag regner det\nbare på den andre siden av gata.\nVi vinker.'],
      },
    ],
  },
  {
    slug: 'nattbussen',
    language: 'nb',
    form: 'Føljetong',
    title: 'Nattbussen',
    summary:
      'Hver natt går linje 0 fra en holdeplass som ikke finnes. En fortelling i ukentlige deler.',
    author: contributors.amina,
    publishedAt: '2026-11-28T09:00:00+01:00',
    pages: 96,
    isExcerpt: true,
    spine: 'green',
    chapters: [
      {
        title: 'Første del: Holdeplassen',
        paragraphs: [
          'Skiltet sto der bare når det regnet. Det hadde tatt Mira tre uker å forstå det, og enda en uke å tro på det.',
          'Linje 0, sto det. Avgang når du er klar.',
          'Bussen kom uten lyd. Sjåføren så rett fram. «Du trenger ikke billett», sa hun, «men du må vite hva du reiser fra.»',
          'Mira tenkte på leiligheten, på telefonen som lå igjen på kjøkkenbenken og fortsatt ringte. «Det vet jeg», sa hun, og gikk om bord.',
        ],
      },
    ],
  },
  {
    slug: 'arkivaren',
    language: 'nb',
    form: 'Roman',
    title: 'Arkivaren',
    summary:
      'I kjelleren under rådhuset oppbevares alt byen har bestemt seg for å glemme. En dag mangler en mappe.',
    author: contributors.tor,
    publishedAt: '2026-11-20T09:00:00+01:00',
    pages: 204,
    isExcerpt: true,
    spine: 'rose',
    chapters: [
      {
        title: 'Mappe 1',
        paragraphs: [
          'Reglene var enkle. Ingenting skulle ut, ingenting skulle leses, og lyset skulle slukkes klokka fire.',
          'Henrik hadde fulgt dem i elleve år. Han likte dem. De tok bort de vanskelige valgene og lot ham sitte igjen med de lette: hvilken hylle, hvilken eske, hvilken penn.',
          'Derfor merket han det med en gang. Mellom 4 416 og 4 418 var det et mellomrom, så tynt som en finger, og det luktet svakt av parfyme.',
        ],
      },
    ],
  },
];
