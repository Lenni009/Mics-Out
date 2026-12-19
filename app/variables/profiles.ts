import julianImg from '../assets/profiles/julian.png';
import kommissarImg from '../assets/profiles/kommissar.png';
import lizzImg from '../assets/profiles/lizz.png';
import maikImg from '../assets/profiles/maik.png';
import technikerImg from '../assets/profiles/techniker.png';
import thomasImg from '../assets/profiles/thomas.png';
import veraImg from '../assets/profiles/vera.png';

export const profiles: Profile[] = [
  {
    name: 'Maik',
    role: 'Sänger',
    img: maikImg,
    bulletPoints: [
      '32 Jahre alt',
      'Laut, charismatisch und provokant',
      'Selbstbewusste Rampensau mit Hang zur Selbstüberschätzung',
      'Liebt den Applaus',
      'Hasst es, sich etwas vorschreiben zu lassen',
      'Sucht ständig den nächsten Kick und überschreitet gerne Grenzen',
      'Hat vor 10 Jahren gemeinsam mit Julian die Band gegründet',
    ],
  },
  {
    name: 'Julian',
    role: 'Schlagzeuger',
    img: julianImg,
    bulletPoints: [
      '29 Jahre alt',
      'Introvertiert und feinfühlig',
      'Kreativ, aber zweifelt an sich selbst',
      'Hat die Band vor 10 Jahren mit Maik gegründet',
      'Wünscht sich Anerkennung, scheut aber das Rampenlicht',
      'Versteckt sich lieber im Hintergrund, obwohl er gesehen werden möchte',
      'Die neue Erfolgschance durch Vera setzt ihn unter enormen Druck',
    ],
  },
  {
    name: 'Vera',
    role: 'Bassistin',
    img: veraImg,
    bulletPoints: [
      '34 Jahre alt',
      'Laut, charismatisch und provokant',
      'Erkennt Chancen und ergreift sie konsequent',
      'Hat wenig Geduld für Ausreden und leeres Gerede',
      'Hat Nightshift vor drei Jahren aus der Bedeutungslosigkeit geholt',
    ],
  },
  {
    name: 'Thomas',
    role: 'Manager',
    img: thomasImg,
    bulletPoints: ['Gewandter Netzwerker und sourveränder Geschäftsmann'],
  },
  {
    name: 'Lizz',
    role: 'Vor-Act, Content-Creator',
    img: lizzImg,
    bulletPoints: ['Vor-Act der Tour und zugleich eine präsente Content-Creatorin'],
  },
  {
    name: 'Techniker',
    role: 'Techniker',
    img: technikerImg,
    bulletPoints: ['Unscheinbares Mitglied der Crew'],
  },
  {
    name: 'Kommissar',
    role: 'Kommissar',
    img: kommissarImg,
    bulletPoints: [
      '35 Jahre alt',
      'Exzentrisch, rational und beobachtend',
      'Sein Beruf ist für ihn nicht nur Arbeit, sondern echte Leidenschaft',
      'Durch einen mysteriösen Fall wird er als externer Ermittler hinzugezogen und übernimmt die Aufklärung des Falls',
    ],
  },
];
