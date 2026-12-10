import {
  Wallet, WalletCards, CreditCard, Banknote, Coins, Euro, PiggyBank, Landmark, Vault,
  HandCoins, Percent, ReceiptEuro, ArrowLeftRight, ChartLine, TrendingUp, TrendingDown, Gem,
  ShoppingCart, ShoppingBasket, ShoppingBag, Package, Store, Utensils, UtensilsCrossed, Coffee,
  Pizza, Sandwich, Croissant, Beef, Salad, Apple, Wheat, Wine, Beer, Martini, CupSoda, IceCream,
  Cake,
  House, Home, Building2, KeyRound, Sofa, Bed, Lamp, Lightbulb, Zap, PlugZap, Flame, Heater,
  Droplet, Trash2, Waves, Sun, Wifi, Router, Phone, Smartphone, PaintRoller, Hammer, Wrench,
  WashingMachine, SprayCan,
  Car, CarFront, Fuel, CircleParking, Route, Bus, TramFront, Train, Plane, Bike, Ship, CarTaxiFront,
  Stethoscope, Pill, Syringe, Hospital, HeartPulse, Smile, Glasses, Scissors, Sparkles, Dumbbell,
  Flower2,
  Baby, School, Backpack, GraduationCap, BookOpen, Book, Shirt, Gift, PawPrint, Users, HandHeart,
  Heart,
  PartyPopper, Ticket, Film, Clapperboard, Popcorn, Tv, Music, Headphones, Gamepad2, Trophy,
  Volleyball, MountainSnow, CableCar, Fish, Tent, Palmtree, Luggage, BedDouble, Camera,
  Briefcase, Calculator, Scale, FileText, Stamp, Mail, Mailbox, ShieldCheck, HeartHandshake,
  Monitor, Code, Cloud, Bot, IdCard,
  Tag, Tags, Star, Target, Repeat, Calendar, Clock, MapPin, Umbrella, TreePine, Receipt,
  ReceiptText, Cigarette, DollarSign, Bookmark,
  type LucideIcon,
} from 'lucide-react';

export interface IconEntry {
  /** Chiave salvata a DB (`categories.icon`, `accounts.icon`): non cambiarla mai. */
  key: string;
  icon: LucideIcon;
  /** Nome in italiano: aria-label e ricerca. */
  label: string;
  /** Parole in più per la ricerca e per i suggerimenti dal nome della categoria. */
  keywords?: string;
}

export interface IconGroup {
  label: string;
  icons: IconEntry[];
}

/**
 * Catalogo mostrato dal selettore, diviso per tema. Le parole chiave servono
 * sia alla ricerca ("acqua" → goccia) sia ai suggerimenti calcolati dal nome
 * della categoria (vedi `suggestIcons`).
 */
export const ICON_GROUPS: IconGroup[] = [
  {
    label: 'Soldi e banca',
    icons: [
      { key: 'wallet', icon: Wallet, label: 'Portafoglio', keywords: 'stipendio contanti' },
      { key: 'wallet-cards', icon: WalletCards, label: 'Carte', keywords: 'portafoglio' },
      { key: 'credit-card', icon: CreditCard, label: 'Carta di credito', keywords: 'carta bancomat pagamento' },
      { key: 'banknote', icon: Banknote, label: 'Contanti', keywords: 'prelievo banconote stipendio liquidazione' },
      { key: 'coins', icon: Coins, label: 'Monete', keywords: 'spiccioli' },
      { key: 'euro', icon: Euro, label: 'Euro', keywords: 'soldi' },
      { key: 'piggy-bank', icon: PiggyBank, label: 'Risparmi', keywords: 'salvadanaio accantonamento' },
      { key: 'landmark', icon: Landmark, label: 'Banca', keywords: 'spese bancarie istituto' },
      { key: 'vault', icon: Vault, label: 'Cassaforte', keywords: 'deposito' },
      { key: 'hand-coins', icon: HandCoins, label: 'Rimborso', keywords: 'rimborsi prestito finanziamento finanziamenti rata' },
      { key: 'percent', icon: Percent, label: 'Interessi', keywords: 'commissioni tasso' },
      { key: 'receipt-euro', icon: ReceiptEuro, label: 'Tasse', keywords: 'imposte f24 tributi' },
      { key: 'arrow-left-right', icon: ArrowLeftRight, label: 'Giroconto', keywords: 'trasferimento bonifico' },
      { key: 'chart-line', icon: ChartLine, label: 'Investimenti', keywords: 'fondi borsa azioni etf' },
      { key: 'trending-up', icon: TrendingUp, label: 'In crescita', keywords: 'rendimento entrate' },
      { key: 'trending-down', icon: TrendingDown, label: 'In calo', keywords: 'perdita uscite' },
      { key: 'gem', icon: Gem, label: 'Gioielli', keywords: 'lusso oro' },
    ],
  },
  {
    label: 'Spesa e cibo',
    icons: [
      { key: 'cart', icon: ShoppingCart, label: 'Carrello', keywords: 'spesa supermercato conad coop esselunga' },
      { key: 'basket', icon: ShoppingBasket, label: 'Cestino spesa', keywords: 'spesa alimentari varie' },
      { key: 'bag', icon: ShoppingBag, label: 'Shopping', keywords: 'acquisti negozio' },
      { key: 'package', icon: Package, label: 'Pacco', keywords: 'online amazon spedizione' },
      { key: 'store', icon: Store, label: 'Negozio', keywords: 'bottega' },
      { key: 'utensils', icon: Utensils, label: 'Ristorante', keywords: 'pranzo cena ristoro mangiare' },
      { key: 'utensils-crossed', icon: UtensilsCrossed, label: 'Mensa', keywords: 'pasti' },
      { key: 'coffee', icon: Coffee, label: 'Bar', keywords: 'caffè colazione ristoro' },
      { key: 'pizza', icon: Pizza, label: 'Pizza', keywords: 'pizzeria' },
      { key: 'sandwich', icon: Sandwich, label: 'Panino', keywords: 'pranzo' },
      { key: 'croissant', icon: Croissant, label: 'Brioche', keywords: 'colazione pasticceria' },
      { key: 'beef', icon: Beef, label: 'Carne', keywords: 'macelleria carni' },
      { key: 'salad', icon: Salad, label: 'Verdura', keywords: 'ortofrutta' },
      { key: 'apple', icon: Apple, label: 'Frutta', keywords: 'ortofrutta' },
      { key: 'wheat', icon: Wheat, label: 'Panificio', keywords: 'pane forno' },
      { key: 'wine', icon: Wine, label: 'Vino', keywords: 'enoteca' },
      { key: 'beer', icon: Beer, label: 'Birra', keywords: 'pub' },
      { key: 'martini', icon: Martini, label: 'Aperitivo', keywords: 'cocktail drink' },
      { key: 'cup-soda', icon: CupSoda, label: 'Bibita', keywords: 'fast food' },
      { key: 'ice-cream', icon: IceCream, label: 'Gelato', keywords: 'gelateria' },
      { key: 'cake', icon: Cake, label: 'Torta', keywords: 'compleanno pasticceria' },
    ],
  },
  {
    label: 'Casa e utenze',
    icons: [
      { key: 'house', icon: House, label: 'Casa', keywords: 'abitazione' },
      { key: 'building', icon: Building2, label: 'Condominio', keywords: 'palazzo spese condominiali azienda ufficio' },
      { key: 'key', icon: KeyRound, label: 'Mutuo', keywords: 'affitto chiavi leasing' },
      { key: 'sofa', icon: Sofa, label: 'Arredamento', keywords: 'mobili robe per la casa' },
      { key: 'bed', icon: Bed, label: 'Letto', keywords: 'camera' },
      { key: 'lamp', icon: Lamp, label: 'Lampada', keywords: 'illuminazione' },
      { key: 'zap', icon: Zap, label: 'Luce', keywords: 'energia elettricità corrente bolletta' },
      { key: 'lightbulb', icon: Lightbulb, label: 'Lampadina', keywords: 'luce idea' },
      { key: 'plug-zap', icon: PlugZap, label: 'Utenze', keywords: 'bollette spina' },
      { key: 'flame', icon: Flame, label: 'Gas', keywords: 'metano riscaldamento' },
      { key: 'heater', icon: Heater, label: 'Riscaldamento', keywords: 'pellet stufa legna caldaia' },
      { key: 'droplet', icon: Droplet, label: 'Acqua', keywords: 'idrico bolletta' },
      { key: 'trash', icon: Trash2, label: 'Rifiuti', keywords: 'tari tassa rifiuti spazzatura' },
      { key: 'waves', icon: Waves, label: 'Consorzio di bonifica', keywords: 'bonifica canali' },
      { key: 'sun', icon: Sun, label: 'Fotovoltaico', keywords: 'gse solare pannelli' },
      { key: 'wifi', icon: Wifi, label: 'Internet', keywords: 'fibra adsl wifi' },
      { key: 'router', icon: Router, label: 'Modem', keywords: 'internet rete' },
      { key: 'phone', icon: Phone, label: 'Telefono', keywords: 'fisso chiamate' },
      { key: 'smartphone', icon: Smartphone, label: 'Cellulare', keywords: 'telefono ricarica sim' },
      { key: 'paint-roller', icon: PaintRoller, label: 'Manutenzione', keywords: 'lavori imbianchino ristrutturazione' },
      { key: 'hammer', icon: Hammer, label: 'Fai da te', keywords: 'bricolage ferramenta' },
      { key: 'wrench', icon: Wrench, label: 'Riparazioni', keywords: 'officina idraulico meccanico' },
      { key: 'washing-machine', icon: WashingMachine, label: 'Elettrodomestici', keywords: 'lavatrice lavanderia' },
      { key: 'spray-can', icon: SprayCan, label: 'Pulizia e igiene', keywords: 'detersivi tigotà drogheria' },
    ],
  },
  {
    label: 'Trasporti',
    icons: [
      { key: 'car', icon: Car, label: 'Auto', keywords: 'macchina' },
      { key: 'car-front', icon: CarFront, label: 'Leasing auto', keywords: 'noleggio auto' },
      { key: 'fuel', icon: Fuel, label: 'Carburante', keywords: 'rifornimento benzina diesel gasolio' },
      { key: 'parking', icon: CircleParking, label: 'Parcheggio', keywords: 'sosta garage' },
      { key: 'route', icon: Route, label: 'Pedaggi', keywords: 'autostrada telepass viaggio' },
      { key: 'bus', icon: Bus, label: 'Autobus', keywords: 'trasporti pubblici' },
      { key: 'tram', icon: TramFront, label: 'Tram e metro', keywords: 'trasporti pubblici' },
      { key: 'train', icon: Train, label: 'Treno', keywords: 'trasporti pubblici trenitalia' },
      { key: 'plane', icon: Plane, label: 'Aereo', keywords: 'volo voli viaggio' },
      { key: 'bike', icon: Bike, label: 'Bici', keywords: 'bicicletta' },
      { key: 'ship', icon: Ship, label: 'Traghetto', keywords: 'nave' },
      { key: 'taxi', icon: CarTaxiFront, label: 'Taxi', keywords: 'uber ncc' },
    ],
  },
  {
    label: 'Salute e cura',
    icons: [
      { key: 'stethoscope', icon: Stethoscope, label: 'Medico', keywords: 'salute visita medica' },
      { key: 'pill', icon: Pill, label: 'Farmacia', keywords: 'medicine farmaci allergia' },
      { key: 'syringe', icon: Syringe, label: 'Analisi', keywords: 'vaccino esami prelievo sangue' },
      { key: 'hospital', icon: Hospital, label: 'Ospedale', keywords: 'clinica ticket' },
      { key: 'heart-pulse', icon: HeartPulse, label: 'Salute', keywords: 'cardiologo' },
      { key: 'smile', icon: Smile, label: 'Dentista', keywords: 'denti ortodonzia' },
      { key: 'glasses', icon: Glasses, label: 'Ottico', keywords: 'occhiali lenti' },
      { key: 'scissors', icon: Scissors, label: 'Parrucchiere', keywords: 'parrucco barbiere capelli' },
      { key: 'sparkles', icon: Sparkles, label: 'Benessere', keywords: 'estetista bellezza spa ai' },
      { key: 'dumbbell', icon: Dumbbell, label: 'Palestra', keywords: 'sport fitness' },
      { key: 'flower', icon: Flower2, label: 'Fiori', keywords: 'piante giardino allergia' },
    ],
  },
  {
    label: 'Famiglia e persone',
    icons: [
      { key: 'baby', icon: Baby, label: 'Bambini', keywords: 'bimbi bimbe figli' },
      { key: 'school', icon: School, label: 'Scuola', keywords: 'asilo mensa retta' },
      { key: 'backpack', icon: Backpack, label: 'Materiale scolastico', keywords: 'zaino cartoleria' },
      { key: 'graduation', icon: GraduationCap, label: 'Istruzione', keywords: 'università corsi formazione' },
      { key: 'book-open', icon: BookOpen, label: 'Libri', keywords: 'libreria lettura' },
      { key: 'book', icon: Book, label: 'Libro', keywords: 'quaderno' },
      { key: 'shirt', icon: Shirt, label: 'Abbigliamento', keywords: 'vestiti scarpe' },
      { key: 'gift', icon: Gift, label: 'Regali', keywords: 'regalo compleanno natale' },
      { key: 'pet', icon: PawPrint, label: 'Animali', keywords: 'cane gatto veterinario' },
      { key: 'users', icon: Users, label: 'Famiglia', keywords: 'persone amici' },
      { key: 'hand-heart', icon: HandHeart, label: 'Beneficenza', keywords: 'donazioni offerte' },
      { key: 'heart', icon: Heart, label: 'Cuore', keywords: 'amore' },
    ],
  },
  {
    label: 'Tempo libero',
    icons: [
      { key: 'party', icon: PartyPopper, label: 'Svago', keywords: 'festa divertimento' },
      { key: 'ticket', icon: Ticket, label: 'Biglietti', keywords: 'eventi concerti iscrizione divertimento' },
      { key: 'film', icon: Film, label: 'Cinema', keywords: 'film' },
      { key: 'clapperboard', icon: Clapperboard, label: 'Streaming', keywords: 'netflix prime disney on demand' },
      { key: 'popcorn', icon: Popcorn, label: 'Popcorn', keywords: 'cinema' },
      { key: 'tv', icon: Tv, label: 'TV', keywords: 'televisione canone' },
      { key: 'music', icon: Music, label: 'Musica', keywords: 'spotify concerti' },
      { key: 'headphones', icon: Headphones, label: 'Cuffie', keywords: 'audio podcast' },
      { key: 'gaming', icon: Gamepad2, label: 'Videogiochi', keywords: 'playstation xbox console' },
      { key: 'trophy', icon: Trophy, label: 'Gare', keywords: 'sport tennis torneo' },
      { key: 'volleyball', icon: Volleyball, label: 'Sport con palla', keywords: 'calcio tennis pallavolo padel' },
      { key: 'mountain-snow', icon: MountainSnow, label: 'Montagna', keywords: 'sci neve settimana bianca' },
      { key: 'cable-car', icon: CableCar, label: 'Skipass', keywords: 'funivia impianti sci' },
      { key: 'fish', icon: Fish, label: 'Pesca', keywords: 'pesce' },
      { key: 'tent', icon: Tent, label: 'Campeggio', keywords: 'camping' },
      { key: 'palmtree', icon: Palmtree, label: 'Vacanze', keywords: 'mare ferie' },
      { key: 'luggage', icon: Luggage, label: 'Viaggio', keywords: 'valigia vacanze varie' },
      { key: 'hotel', icon: BedDouble, label: 'Alloggio', keywords: 'hotel albergo alloggi airbnb' },
      { key: 'camera', icon: Camera, label: 'Foto', keywords: 'fotografia' },
    ],
  },
  {
    label: 'Lavoro e servizi',
    icons: [
      { key: 'briefcase', icon: Briefcase, label: 'Lavoro', keywords: 'ufficio stipendio' },
      { key: 'calculator', icon: Calculator, label: 'Commercialista', keywords: 'contabilità consulente' },
      { key: 'scale', icon: Scale, label: 'Avvocato', keywords: 'legale notaio' },
      { key: 'file-text', icon: FileText, label: 'Documenti', keywords: 'pratiche' },
      { key: 'stamp', icon: Stamp, label: 'Imposta di bollo', keywords: 'bollo marca' },
      { key: 'mail', icon: Mail, label: 'Raccomandata', keywords: 'lettera posta' },
      { key: 'mailbox', icon: Mailbox, label: 'Poste', keywords: 'posta ufficio postale' },
      { key: 'shield-check', icon: ShieldCheck, label: 'Assicurazione', keywords: 'polizza rc' },
      { key: 'heart-handshake', icon: HeartHandshake, label: 'Assicurazione vita', keywords: 'polizza vita' },
      { key: 'id-card', icon: IdCard, label: 'Tessera', keywords: 'iscrizione associazione quota' },
      { key: 'monitor', icon: Monitor, label: 'Computer', keywords: 'pc' },
      { key: 'code', icon: Code, label: 'Software', keywords: 'licenze programmi' },
      { key: 'cloud', icon: Cloud, label: 'Cloud', keywords: 'icloud google drive dropbox' },
      { key: 'bot', icon: Bot, label: 'AI', keywords: 'intelligenza artificiale chatgpt claude' },
    ],
  },
  {
    label: 'Generiche',
    icons: [
      { key: 'repeat', icon: Repeat, label: 'Abbonamento', keywords: 'abbonamenti ricorrente' },
      { key: 'receipt', icon: Receipt, label: 'Scontrino', keywords: 'competenze spese' },
      { key: 'receipt-text', icon: ReceiptText, label: 'Fattura', keywords: 'ricevuta altro' },
      { key: 'tag', icon: Tag, label: 'Etichetta', keywords: 'varie' },
      { key: 'tags', icon: Tags, label: 'Etichette', keywords: 'saldi' },
      { key: 'star', icon: Star, label: 'Preferiti', keywords: 'stella' },
      { key: 'target', icon: Target, label: 'Obiettivo', keywords: 'traguardo' },
      { key: 'calendar', icon: Calendar, label: 'Calendario', keywords: 'scadenza' },
      { key: 'clock', icon: Clock, label: 'Orologio', keywords: 'tempo' },
      { key: 'pin', icon: MapPin, label: 'Luogo', keywords: 'posizione' },
      { key: 'umbrella', icon: Umbrella, label: 'Ombrello', keywords: 'pioggia' },
      { key: 'tree', icon: TreePine, label: 'Albero', keywords: 'natale bosco' },
      { key: 'cigarette', icon: Cigarette, label: 'Tabacchi', keywords: 'sigarette' },
    ],
  },
];

/**
 * Chiavi non più proposte dal selettore ma ancora presenti a DB: continuano a
 * risolversi (niente icone rotte), semplicemente non si possono più scegliere.
 * `home` è lo stesso disegno di `house` (alias di lucide).
 */
const LEGACY_ICONS: Record<string, LucideIcon> = {
  home: Home,
  'dollar-sign': DollarSign,
  bookmark: Bookmark,
};

export const ICON_POOL: Record<string, LucideIcon> = {
  ...LEGACY_ICONS,
  ...Object.fromEntries(ICON_GROUPS.flatMap((g) => g.icons.map((e) => [e.key, e.icon]))),
};

export const ICON_KEYS = Object.keys(ICON_POOL);

const ENTRIES: IconEntry[] = ICON_GROUPS.flatMap((g) => g.icons);

/** Minuscolo e senza accenti: "Caffè" e "caffe" devono trovarsi a vicenda. */
export function normalizeSearch(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function haystack(e: IconEntry): string {
  return normalizeSearch(`${e.key} ${e.label} ${e.keywords ?? ''}`);
}

/** Icone che corrispondono alla ricerca (su chiave, nome e parole chiave). */
export function searchIcons(query: string): IconEntry[] {
  const q = normalizeSearch(query.trim());
  if (!q) return ENTRIES;
  return ENTRIES.filter((e) => haystack(e).includes(q));
}

/**
 * Suggerimenti dal nome della categoria: ogni parola di almeno 3 lettere
 * ("Tassa rifiuti" → "tassa", "rifiuti") viene cercata come parola intera
 * nelle parole chiave. Prima le icone il cui **nome** coincide.
 */
export function suggestIcons(name: string, limit = 7): IconEntry[] {
  const words = normalizeSearch(name)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);
  if (words.length === 0) return [];
  const scored = ENTRIES.map((e) => {
    const label = normalizeSearch(e.label);
    const tokens = new Set(haystack(e).split(/\s+/));
    let score = 0;
    for (const w of words) {
      if (label === w || label.split(' ').includes(w)) score += 3;
      else if (tokens.has(w)) score += 2;
      else if (w.length >= 5 && [...tokens].some((t) => t.startsWith(w) || (w.startsWith(t) && t.length >= 5))) score += 1;
    }
    return { e, score };
  }).filter((s) => s.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.e);
}

/** Etichetta italiana di una chiave (o la chiave stessa, se è legacy). */
export function iconLabel(key: string | null | undefined): string | null {
  if (!key) return null;
  return ENTRIES.find((e) => e.key === key)?.label ?? key;
}

/**
 * Risolve una chiave in un componente icona. Se la chiave non è registrata,
 * ritorna `Wallet` come fallback (così le icone "vecchie" non rompono nulla).
 */
export function getIcon(key: string | null | undefined): LucideIcon {
  if (!key) return Wallet;
  return ICON_POOL[key] ?? Wallet;
}

/**
 * Come `getIcon` ma senza ripiego: `null` se la chiave non è nel pool (anche
 * in PascalCase, come "ShoppingCart" → "shopping-cart"). Serve dove un'icona
 * generica sbagliata è peggio di nessuna icona (tassello della categoria).
 */
export function findIcon(key: string | null | undefined): LucideIcon | null {
  if (!key) return null;
  const kebab = key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return ICON_POOL[key] ?? ICON_POOL[kebab] ?? null;
}
