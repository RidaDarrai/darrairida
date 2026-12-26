/* Hand-drawn background doodles. Each one is drawn in a 100 x 100 box as
   plain path data, then roughened with rough.js so the lines look sketched. */
import rough from 'roughjs';

export const DOODLES = {
  // --- places ---
  'Hassan II Mosque, Casablanca': ['M58 80V24H76V80', 'M62 24V15H72V24', 'M62 15L67 6L72 15', 'M62 34H72V46H62Z', 'M67 52V66', 'M10 80V52H58', 'M10 52L16 43H52L58 52', 'M17 80V68A5 5 0 0 1 27 68V80', 'M31 80V68A5 5 0 0 1 41 68V80', 'M45 80V68A5 5 0 0 1 55 68V80', 'M6 90Q14 84 22 90T38 90T54 90T70 90T86 90'],
  'Hassan Tower, Rabat': ['M34 84V20H66V84', 'M34 20V14H40V20M47 20V14H53V20M60 20V14H66V20', 'M41 40V32A4 4 0 0 1 49 32V40', 'M51 40V32A4 4 0 0 1 59 32V40', 'M41 50H59V62H41Z', 'M41 56L50 50L59 56L50 62Z', 'M45 84V74A5 5 0 0 1 55 74V84', 'M14 84V66H20V84', 'M24 84V72H29V84', 'M71 84V72H76V84', 'M80 84V66H86V84', 'M8 84H92'],
  'Bab Boujloud, Fes': ['M8 84V28H92V84', 'M8 28V20H16V28M24 28V20H32V28M40 28V20H48V28M56 28V20H64V28M72 28V20H80V28M84 28V20H92V28', 'M36 84V56C32 44 42 38 50 34C58 38 68 44 64 56V84', 'M14 84V64C12 56 18 52 22 50C26 52 32 56 30 64V84', 'M70 84V64C68 56 74 52 78 50C82 52 88 56 86 64V84', 'M14 38H34', 'M66 38H86', 'M4 84H96'],
  'Saidia beach': ['M20 46C24 22 62 14 78 36Z', 'M20 46Q32 36 40 42Q48 30 58 39Q68 30 78 36', 'M49 41L56 80', 'M80 12A7 7 0 1 1 79.900 12Z', 'M66 80L86 68L92 72', 'M6 82Q14 76 22 82T38 82T54 82T70 82T86 82', 'M14 91Q22 85 30 91T46 91T62 91T78 91'],
  "Boat, Cap de l'Eau": ['M12 62H88L78 80H24Z', 'M50 62V14', 'M50 18L78 54H50', 'M46 26L26 54H46Z', 'M50 14L60 10L50 7', 'M6 88Q14 82 22 88T38 88T54 88T70 88T86 88'],
  'Mount Toubkal': ['M4 84L30 44L40 56L58 24L96 84Z', 'M46 45L52 50L58 42L64 50L70 43', 'M24 53L30 58L36 51', 'M52 24L58 6L64 24', 'M54 18H62', 'M14 24Q18 16 25 21Q32 16 35 24Z'],
  // --- hiking ---
  Boot: ['M30 14H56V44C62 54 86 52 88 72H26C28 52 32 40 30 14Z', 'M24 72H90V82H24Z', 'M44 24H56M44 34H56M46 44L57 46M52 53L62 52', 'M34 82V77M46 82V77M58 82V77M70 82V77M80 82V77'],
  Backpack: ['M26 86V40C26 22 74 22 74 40V86Z', 'M40 27V18C40 11 60 11 60 18V27', 'M34 58H66V78H34Z', 'M34 65H66', 'M36 44H64', 'M26 54H18V78H26', 'M74 54H82V78H74', 'M24 86H76V93H24Z'],
  Compass: ['M50 22A33 33 0 1 1 49.900 22Z', 'M50 29A26 26 0 1 1 49.900 29Z', 'M62 40L55 60L38 70L45 50Z', 'M45 50L55 60', 'M50 22V14M44 14H56V8H44Z'],
  Tent: ['M50 18L92 82H8Z', 'M50 18V44L36 82M50 44L64 82', 'M50 18L46 11M50 18L54 11', 'M8 82L3 88M92 82L97 88'],
  Carabiner: ['M30 74V28C30 8 74 6 78 28C80 40 74 60 66 76C60 92 30 92 30 74Z', 'M39 72V30C39 18 66 16 69 30C70 40 64 58 58 72C54 82 39 82 39 72Z', 'M77 40L68 37M69 68L61 64', 'M30 36L39 36M30 62L39 62'],
  // --- gym ---
  Dumbbell: ['M34 46H66V54H34Z', 'M24 28H34V72H24Z', 'M66 28H76V72H66Z', 'M15 36H24V64H15Z', 'M76 36H85V64H76Z', 'M8 47H15V53H8M85 47H92V53H85'],
  Kettlebell: ['M34 46C24 12 76 12 66 46', 'M42 42C36 22 64 22 58 42', 'M34 44C8 60 20 88 34 88H66C80 88 92 60 66 44C56 38 44 38 34 44Z', 'M50 56A9 9 0 1 1 49.900 56Z'],
  Shaker: ['M30 34H70L65 90H35Z', 'M27 22H73V34H27Z', 'M42 22V12H60V22', 'M58 48H67M57 58H66M56 68H65', 'M34 74Q42 69 50 74T66 73'],
  // --- everyday ---
  Teapot: ['M30 44C16 60 22 82 36 84H62C76 82 82 60 68 44Z', 'M32 44C36 28 62 28 66 44Z', 'M49 32V24M49 24L45 18L49 12L53 18Z', 'M26 64C14 62 14 46 4 38L12 35C22 42 20 50 28 52', 'M70 50C94 42 94 76 73 72', 'M34 84L31 91H67L64 84', 'M36 58Q49 68 62 58'],
  'Mint tea': ['M30 34H70L64 88H36Z', 'M32 48H68', 'M38 60L44 54L50 60L56 54L62 60', 'M38 72L44 66L50 72L56 66L62 72', 'M52 34C50 24 54 18 60 12', 'M56 22C46 22 42 16 42 10C50 10 56 14 56 22Z', 'M58 18C62 8 70 8 76 10C74 18 66 22 58 18Z'],
  'Palm tree': ['M46 88C50 66 48 52 52 36L58 37C56 54 58 68 58 88', 'M55 36C44 18 26 20 16 32C30 28 42 30 55 36Z', 'M55 36C38 32 24 42 22 58C32 46 42 40 55 36Z', 'M55 36C62 16 82 18 90 30C78 26 66 28 55 36Z', 'M55 36C72 32 84 42 86 58C78 46 68 40 55 36Z', 'M55 36C50 22 56 12 64 8C66 18 62 28 55 36Z', 'M30 88Q52 80 76 88'],
  // --- code ---
  Code: ['M8 20H92V82H8Z', 'M8 34H92', 'M15 27H18M23 27H26M31 27H34', 'M34 47L22 58L34 69', 'M66 47L78 58L66 69', 'M55 44L45 72'],
  Laptop: ['M20 22H80V64H20Z', 'M26 28H74V58H26Z', 'M20 64L8 80H92L80 64', 'M42 72H58', 'M34 38H48M34 45H60M34 52H52'],
  Coffee: ['M22 40H70V66C70 84 22 84 22 66Z', 'M70 46C90 42 90 70 69 66', 'M12 88H80', 'M36 32C30 24 42 22 36 12M50 32C44 24 56 22 50 12'],
  // --- more of Morocco ---
  'Koutoubia, Marrakech': ['M34 88V30H66V88', 'M34 30V24H40V30M47 30V24H53V30M60 30V24H66V30', 'M43 24V14H57V24', 'M43 14Q50 4 57 14', 'M50 9V2', 'M42 52V44A8 8 0 0 1 58 44V52Z', 'M42 72V64A8 8 0 0 1 58 64V72Z', 'M34 36H66M34 58H66', 'M24 88H76'],
  'Chefchaouen door': ['M22 88V40C22 10 78 10 78 40V88Z', 'M31 88V44C31 22 69 22 69 44V88', 'M50 28V88', 'M31 50H69', 'M36 58H45V72H36Z', 'M55 58H64V72H55Z', 'M46 78A1.500 1.500 0 1 1 45.900 78Z', 'M8 88V74H18V88Z', 'M13 74C6 66 8 60 13 58C18 60 20 66 13 74Z', 'M4 88H96'],
  'Aït Benhaddou': ['M6 86V56H26V86', 'M26 86V36H46V86', 'M46 60H66V86', 'M66 86V30H88V86', 'M26 36V30H31V36M36 36V30H41V36', 'M66 30V24H72V30M82 30V24H88V30', 'M6 56V51H11V56M21 56V51H26V56', 'M33 46H39V54H33Z', 'M74 42H80V50H74Z', 'M13 66H19V72H13Z', 'M52 86V76A4 4 0 0 1 60 76V86', 'M2 86H96'],
  'Camel, Sahara': ['M18 30C12 30 10 36 16 38L26 38C28 54 32 60 40 60', 'M18 30C22 24 30 26 32 32C34 44 38 46 42 46C46 28 62 26 66 46C76 46 80 52 78 60', 'M40 60V84M47 62V84', 'M68 62V84M76 60V84', 'M47 62H68', 'M78 52L84 64', 'M23 32V31', 'M4 90Q28 78 50 88T96 84'],
  Tagine: ['M16 68H84C82 84 72 88 50 88C28 88 18 84 16 68Z', 'M22 68C34 56 44 40 46 24H54C56 40 66 56 78 68', 'M43 24C41 14 59 14 57 24Z', 'M34 60Q50 66 66 60', 'M41 44Q50 48 59 44', 'M66 30C62 24 70 22 66 14M78 40C74 34 82 32 78 24'],
  Lantern: ['M50 6A5 5 0 1 1 49.900 6Z', 'M36 30L50 16L64 30Z', 'M34 30H66L74 52L62 78H38L26 52Z', 'M26 52H74', 'M50 30V78', 'M40 40L50 34L60 40L50 46Z', 'M40 64L50 57L60 64L50 71Z', 'M40 78H60V86H40Z', 'M50 86V94'],
  // --- more hiking ---
  'Climber, Todra Gorge': ['M10 6L18 24L10 42L20 60L12 78L18 94', 'M90 6L84 30L92 50L82 70L90 94', 'M46 24A7 7 0 1 1 45.900 24Z', 'M46 38L52 60', 'M47 42L34 34L20 26', 'M48 46L62 38L58 26', 'M52 60L36 64L18 60', 'M52 60L60 76L50 88', 'M52 60C70 66 66 84 72 96'],
  'Ouzoud Falls': ['M6 26H34L38 34V76', 'M94 26H68L64 34V76', 'M38 34H64', 'M44 36V72M51 36V76M58 36V72', 'M22 82Q30 74 38 80Q46 72 52 79Q60 72 66 80Q74 74 80 82', 'M10 91Q20 85 30 91T50 91T70 91T90 91', 'M16 26C10 18 14 12 18 8C24 12 26 18 20 26', 'M80 26C74 18 78 12 82 8C88 12 90 18 84 26'],
  Campfire: ['M50 12C54 28 74 36 70 56C68 70 32 70 30 56C28 46 36 42 38 32C44 36 46 40 46 44C52 36 52 24 50 12Z', 'M50 46C58 54 58 66 50 66C42 66 42 56 50 46Z', 'M20 86L78 72M22 72L80 86'],
  Pines: ['M34 10L50 34H42L56 56H46L60 76H8L22 56H12L26 34H18Z', 'M34 76V90', 'M74 36L86 54H80L92 76H62', 'M74 36L64 50', 'M76 76V90', 'M4 90H96'],
  Map: ['M10 26L36 16L64 26L90 16V74L64 84L36 74L10 84Z', 'M36 16V74M64 26V84', 'M18 66C26 54 28 48 44 52', 'M50 54L56 58', 'M70 40L80 50M80 40L70 50'],
  Bottle: ['M42 8H58V18H42Z', 'M44 18V26C34 30 32 36 32 42V84C32 92 68 92 68 84V42C68 36 66 30 56 26V18', 'M32 48H68M32 72H68', 'M40 66L48 54L52 60L55 56L61 66Z'],
  'Trekking poles': ['M26 10L60 88M74 10L40 88', 'M22 12L30 8L34 20L27 23Z', 'M78 12L70 8L66 20L73 23Z', 'M50 80L64 76M50 80L36 76', 'M27 23C16 24 14 14 22 12M73 23C84 24 86 14 78 12'],
  Rope: ['M50 26C20 26 20 78 50 78C80 78 80 26 50 26Z', 'M50 34C30 34 30 70 50 70C70 70 70 34 50 34Z', 'M50 42C40 42 40 62 50 62C60 62 60 42 50 42Z', 'M42 20H58V44H42Z', 'M42 28H58M42 36H58', 'M62 74C74 80 72 92 86 90'],
  Signpost: ['M46 12H54V88H46Z', 'M54 20H80L90 29L80 38H54Z', 'M46 44H20L10 53L20 62H46Z', 'M60 29H76M24 53H40', 'M32 88Q50 80 68 88', 'M22 88H78'],
  // --- more gym ---
  Barbell: ['M4 48H96V53H4Z', 'M14 28H22V73H14Z', 'M22 34H29V67H22Z', 'M78 28H86V73H78Z', 'M71 34H78V67H71Z', 'M40 48V53M45 48V53M55 48V53M60 48V53'],
  'Weight plate': ['M50 12A38 38 0 1 1 49.900 12Z', 'M50 21A29 29 0 1 1 49.900 21Z', 'M50 42A8 8 0 1 1 49.900 42Z', 'M44 28H56M44 72H56', 'M30 44V56M70 44V56'],
  'Flexed arm': ['M26 40L30 18C32 10 44 8 50 14L54 22C54 30 46 32 42 30L42 46C52 36 72 36 80 50C90 66 78 86 56 86H28C14 86 12 66 18 54Z', 'M42 46C40 54 34 58 30 58', 'M56 64C64 68 72 64 74 58', 'M44 16L42 24M38 13L36 22'],
  Stopwatch: ['M50 24A32 32 0 1 1 49.900 24Z', 'M44 8H56V16H44Z', 'M50 16V24', 'M74 28L80 22', 'M50 56V38M50 56L62 62', 'M50 30V33M50 79V82M24 56H27M73 56H76'],
  Trophy: ['M30 14H70V38C70 62 30 62 30 38Z', 'M30 20H16C14 38 22 44 32 44M70 20H84C86 38 78 44 68 44', 'M50 56V72', 'M36 72H64V80H36Z', 'M28 80H72V88H28Z', 'M50 24L53 31L60 32L55 37L56 44L50 40L44 44L45 37L40 32L47 31Z'],
  'Jump rope': ['M18 12H28V40H18Z', 'M72 12H82V40H72Z', 'M23 40C20 96 46 92 50 66C54 40 80 60 77 40', 'M18 20H28M18 28H28M72 20H82M72 28H82'],
  Heartbeat: ['M50 84C8 58 10 20 34 20C44 20 48 26 50 32C52 26 56 20 66 20C90 20 92 58 50 84Z', 'M22 50H38L44 38L52 62L58 50H78'],
  // --- more code ---
  Cursor: ['M26 12L78 52L54 56L42 80Z', 'M56 58L68 80'],
  'Git branch': ['M30 12A9 9 0 1 1 29.900 12Z', 'M30 70A9 9 0 1 1 29.900 70Z', 'M72 24A9 9 0 1 1 71.900 24Z', 'M30 30V70', 'M72 42C72 58 34 50 30 68'],
  Bug: ['M50 32C70 32 72 84 50 86C28 84 30 32 50 32Z', 'M38 34C38 18 62 18 62 34', 'M50 34V86', 'M34 48L18 40M32 60H14M35 72L20 82', 'M66 48L82 40M68 60H86M65 72L80 82', 'M42 22L34 12M58 22L66 12'],
  Database: ['M18 24C18 10 82 10 82 24C82 38 18 38 18 24Z', 'M18 24V76C18 90 82 90 82 76V24', 'M18 42C18 56 82 56 82 42', 'M18 59C18 73 82 73 82 59', 'M70 44V46M70 62V64'],
  Keyboard: ['M6 30H94V72H6Z', 'M14 38H22V45H14ZM28 38H36V45H28ZM42 38H50V45H42ZM56 38H64V45H56ZM70 38H86V45H70Z', 'M14 50H28V57H14ZM34 50H42V57H34ZM48 50H56V57H48ZM62 50H70V57H62ZM76 50H86V57H76Z', 'M28 62H72V67H28Z'],
  Gear: ['M44 10H56L58 21L67 25L76 18L84 26L77 35L81 44L92 46V56L81 58L77 67L84 76L76 84L67 77L58 81L56 92H44L42 81L33 77L24 84L16 76L23 67L19 58L8 56V46L19 44L23 35L16 26L24 18L33 25L42 21Z', 'M50 37A14 14 0 1 1 49.900 37Z'],
  Lightbulb: ['M38 70C38 58 24 54 24 36C24 4 76 4 76 36C76 54 62 58 62 70Z', 'M38 70H62V78H38Z', 'M41 78H59V86H41Z', 'M44 70L42 46L50 52L58 46L56 70', 'M8 36H14M86 36H92M16 12L21 16M84 12L79 16']
};

const gen = rough.generator();
const OPT = { roughness: .7, bowing: .8, preserveVertices: true, disableMultiStroke: true };
export const sketch = (paths, seed) => paths.map((d, i) =>
  gen.toPaths(gen.path(d, { ...OPT, seed: seed * 31 + i + 1 })).map(p => `<path d="${p.d}"/>`).join('')).join('');

/* One repeating tile. Doodles start on a loose grid, get shuffled, then push each
   other apart, so they look scattered but never overlap. Tune the look here: */
const COLS = 5, CELL = 126;   // spacing: a bigger CELL leaves more room
const SIZE = [66, 86];        // smallest and largest doodle
const TILT = 32, TILT_PLACE = 16; // most tilt in degrees; buildings and landscapes stay calmer
const SHIFT = 34, GAP = 104;  // how far they wander, and the closest two may get
const PLACES = /,|Toubkal|beach|door|Benhaddou|Falls|Palm|Pines/;
const FILL = ['M-5 0H5M0 -5V5', 'M0 -3A3 3 0 1 1 -.1 -3Z', 'M-7 0Q-3.500 -5 0 0T7 0', 'M-5 4L0 -5L5 4Z'];

/* repeatable random numbers, so every visit shows the same pattern */
const random = seed => () => {
  seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};

export const SETS = {
  world: { label: 'My world', items: ['Hassan II Mosque, Casablanca', 'Dumbbell', 'Mint tea', 'Boot', 'Code',
  'Tent', 'Coffee', 'Bab Boujloud, Fes', 'Kettlebell', 'Saidia beach',
  'Laptop', 'Mount Toubkal', 'Shaker', 'Hassan Tower, Rabat', 'Compass',
  "Boat, Cap de l'Eau", 'Backpack', 'Teapot', 'Palm tree', 'Carabiner'] },
  morocco: { label: 'Morocco', items: ['Koutoubia, Marrakech', 'Mint tea', 'Camel, Sahara', 'Bab Boujloud, Fes', 'Tagine',
    'Saidia beach', 'Hassan Tower, Rabat', 'Lantern', 'Aït Benhaddou', 'Palm tree',
    'Chefchaouen door', "Boat, Cap de l'Eau", 'Hassan II Mosque, Casablanca', 'Teapot', 'Mount Toubkal'] },
  hike: { label: 'Hike & climb', items: ['Mount Toubkal', 'Boot', 'Campfire', 'Map', 'Climber, Todra Gorge',
    'Backpack', 'Pines', 'Carabiner', 'Ouzoud Falls', 'Compass',
    'Signpost', 'Rope', 'Tent', 'Bottle', 'Trekking poles'] },
  gym: { label: 'Gym', items: ['Barbell', 'Flexed arm', 'Kettlebell', 'Stopwatch', 'Shaker',
    'Trophy', 'Dumbbell', 'Jump rope', 'Weight plate', 'Heartbeat'] },
  dev: { label: 'Developer', items: ['Code', 'Coffee', 'Git branch', 'Keyboard', 'Bug',
    'Laptop', 'Lightbulb', 'Database', 'Cursor', 'Gear'] },
  dots: { label: 'Dots' },
  plain: { label: 'Plain' }
};

export const tile = items => {
  // short sets appear twice per tile, shifted so repeats don't line up
  const names = items.length < 20 ? [...items, ...items.slice(3), ...items.slice(0, 3)] : items;
  const w = COLS * CELL, h = Math.ceil(names.length / COLS) * CELL;
  const rnd = random(names.length * 97 + names[0].length), spread = n => (rnd() * 2 - 1) * n;
  const wrap = (d, size) => d - size * Math.round(d / size); // shortest way round the tile's edges
  let flip = 1;
  const spots = names.map((n, i) => {
    const r = Math.floor(i / COLS), place = PLACES.test(n);
    flip = rnd() < .75 ? -flip : flip; // mostly alternate left and right, but not always
    return { n, x: (i % COLS + (r % 2 ? 1 : .5)) * CELL + spread(SHIFT), y: (r + .5) * CELL + spread(SHIFT),
      size: SIZE[0] + rnd() * (SIZE[1] - SIZE[0]), tilt: flip * (.25 + .75 * rnd()) * (place ? TILT_PLACE : TILT) };
  });
  for (let pass = 0; pass < 60; pass++) for (const a of spots) for (const b of spots) {
    if (a === b) continue;
    const dx = wrap(b.x - a.x, w), dy = wrap(b.y - a.y, h), d = Math.hypot(dx, dy) || 1, push = (GAP - d) / 4;
    if (push > 0) { a.x -= dx / d * push; a.y -= dy / d * push; b.x += dx / d * push; b.y += dy / d * push; }
  }
  // small marks go wherever the most room is left
  const marks = [];
  for (let i = 0; i < names.length; i++) {
    let best = { room: -1 };
    for (let t = 0; t < 60; t++) {
      const x = rnd() * w, y = rnd() * h, far = (l, size) => Math.min(...l.map(o => Math.hypot(wrap(o.x - x, w), wrap(o.y - y, h)) - size));
      const room = Math.min(far(spots, 48), marks.length ? far(marks, 30) : 99);
      if (room > best.room) best = { x, y, room };
    }
    if (best.room > 6) marks.push({ ...best, tilt: rnd() * 90, d: FILL[i % FILL.length] });
  }
  let out = '';
  // repeat whatever crosses an edge on the opposite side, so the tile has no seams
  const put = (o, half, draw) => {
    for (const X of [-w, 0, w]) for (const Y of [-h, 0, h]) {
      const x = (o.x % w + w) % w + X, y = (o.y % h + h) % h + Y;
      if (x > -half && x < w + half && y > -half && y < h + half) out += draw(x.toFixed(1), y.toFixed(1));
    }
  };
  spots.forEach((o, i) => {
    const art = o.art = sketch(DOODLES[o.n], i + 1), k = o.size / 100;
    put(o, 64, (x, y) => `<g transform="translate(${x} ${y}) rotate(${o.tilt.toFixed(1)}) scale(${k.toFixed(3)}) translate(-50 -50)" stroke-width="${(1.45 / k).toFixed(2)}">${art}</g>`);
  });
  marks.forEach(o => put(o, 12, (x, y) => `<path transform="translate(${x} ${y}) rotate(${o.tilt.toFixed(0)})" d="${o.d}"/>`));
  return { w, h, spots, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="#000" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${out}</svg>` };
};

/* Painted as a mask, so the lines take the page's own text colour in light and dark. */
const cache = {};
export const paint = (el, id, scale = 1) => {
  const { items } = SETS[id];
  let mask = 'none';
  if (id === 'dots') mask = `radial-gradient(circle,#000 1.1px,transparent 1.4px) 0 0/${22 * scale}px ${22 * scale}px`;
  if (items) {
    const t = cache[id] ??= tile(items);
    mask = `url("data:image/svg+xml,${encodeURIComponent(t.svg)}") 0 0/${t.w * scale}px ${t.h * scale}px repeat`;
  }
  el.dataset.bg = id;
  el.style.webkitMask = el.style.mask = mask;
};

/* The doodle under the mouse turns green: a coloured copy is drawn exactly on top of it,
   then fades out once the mouse leaves. */
export const lightUp = (bg, layer) => {
  let on = null, key = '';
  const off = () => {
    if (!on) return;
    const old = on;
    on = null; key = '';
    old.classList.remove('on');
    setTimeout(() => old.remove(), 900);
  };
  // cards, the sidebar and other solid areas hide the pattern, so nothing lights up behind them
  const covered = el => {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor) || /^(IMG|VIDEO|IFRAME)$/.test(el.tagName)) return true;
    }
    return false;
  };
  const near = (d, size) => d - size * Math.round(d / size);
  addEventListener('pointermove', e => {
    const t = cache[bg.dataset.bg];
    if (e.pointerType === 'touch' || !t || !SETS[bg.dataset.bg].items || covered(e.target)) return off();
    let hit = null;
    for (const [i, o] of t.spots.entries()) {
      const dx = near(o.x - e.clientX, t.w), dy = near(o.y - e.clientY, t.h);
      if (Math.hypot(dx, dy) < o.size * .52) { hit = { o, x: e.clientX + dx, y: e.clientY + dy, i }; break; }
    }
    if (!hit) return off();
    const id = [bg.dataset.bg, hit.i, Math.round(hit.x), Math.round(hit.y)].join();
    if (id === key) return;
    off();
    const { o, x, y } = hit, k = o.size / 100;
    layer.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 100 100" style="left:${x - o.size / 2}px;top:${y - o.size / 2}px;width:${o.size}px;height:${o.size}px;rotate:${o.tilt.toFixed(1)}deg;stroke-width:${(1.45 / k).toFixed(2)}">${o.art}</svg>`);
    on = layer.lastElementChild;
    key = id;
    on.getBoundingClientRect(); // so the fade-in starts from invisible
    on.classList.add('on');
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', off);
};
