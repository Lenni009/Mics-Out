import { characterImages } from './characters';

export const profiles: Profile[] = [
  {
    name: 'Maik',
    role: 'Sänger',
    img: characterImages.maik,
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
    img: characterImages.julian,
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
    img: characterImages.vera,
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
    img: characterImages.thomas,
    bulletPoints: ['Gewandter Netzwerker und sourveränder Geschäftsmann'],
  },
  {
    name: 'Lizz',
    role: 'Vor-Act, Content-Creator',
    img: characterImages.lizz,
    bulletPoints: ['Vor-Act der Tour und zugleich eine präsente Content-Creatorin'],
  },
  {
    name: 'Alex',
    role: 'Techniker',
    img: characterImages.alex,
    bulletPoints: ['Unscheinbares Mitglied der Crew'],
  },
  {
    name: 'Kommissar',
    role: 'Kommissar',
    img: characterImages.kommissar,
    bulletPoints: [
      '35 Jahre alt',
      'Exzentrisch, rational und beobachtend',
      'Sein Beruf ist für ihn nicht nur Arbeit, sondern echte Leidenschaft',
      'Durch einen mysteriösen Fall wird er als externer Ermittler hinzugezogen und übernimmt die Aufklärung des Falls',
    ],
  },
] as const;
