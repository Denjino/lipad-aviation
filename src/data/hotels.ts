// Hotels offered as suggestions on the hotel request form, grouped by destination. Free text is always accepted.
import { places } from './places';
type H = { name: string; area: string };
const at = (area: string, names: string[]): H[] => names.map((name) => ({ name, area }));

export const hotels: { group: string; items: H[] }[] = [
  { group: 'London', items: places.find((g) => g.group === 'Hotels')!.items },
  { group: 'Paris', items: at('Paris', ['Ritz Paris', 'Hôtel Plaza Athénée', 'Le Bristol Paris', 'Four Seasons Hotel George V', 'Cheval Blanc Paris', 'Shangri-La Paris', 'The Peninsula Paris', 'Le Meurice', 'Hôtel de Crillon']) },
  {
    group: 'Lake Geneva and the Alps',
    items: [
      ...at('Geneva', ['Beau-Rivage Genève', 'Four Seasons Hotel des Bergues']),
      ...at('Lausanne', ['Beau-Rivage Palace', 'Royal Savoy']),
      ...at('Gstaad', ['Gstaad Palace', 'The Alpina Gstaad', 'Le Grand Bellevue']),
      ...at('St. Moritz', ["Badrutt's Palace", 'Kulm Hotel St. Moritz']),
      ...at('Andermatt', ['The Chedi Andermatt']),
      ...at('Crans-Montana', ['Six Senses Crans-Montana']),
      ...at('Verbier', ['The Lodge Verbier']),
      ...at('Courchevel', ['Cheval Blanc Courchevel', 'Les Airelles Courchevel']),
    ],
  },
  {
    group: 'Côte d’Azur and Monaco',
    items: [
      ...at('Antibes', ['Hôtel du Cap-Eden-Roc']),
      ...at('Saint-Jean-Cap-Ferrat', ['Grand-Hôtel du Cap-Ferrat, A Four Seasons Hotel']),
      ...at('Beaulieu-sur-Mer', ['La Réserve de Beaulieu']),
      ...at('Monaco', ['Hôtel de Paris Monte-Carlo', 'Hôtel Hermitage Monte-Carlo']),
      ...at('Cannes', ['Carlton Cannes', 'Hôtel Barrière Le Majestic']),
      ...at('Saint-Tropez', ['Cheval Blanc St-Tropez', 'Château de la Messardière']),
    ],
  },
  {
    group: 'Italy',
    items: [
      ...at('Lake Como', ["Villa d'Este", 'Grand Hotel Tremezzo', 'Passalacqua']),
      ...at('Milan', ['Hotel Principe di Savoia', 'Bulgari Hotel Milano']),
      ...at('Venice', ['Hotel Cipriani', 'Aman Venice']),
      ...at('Rome', ['Hotel de Russie']),
      ...at('Portofino', ['Splendido']),
      ...at('Amalfi Coast', ['Belmond Hotel Caruso, Ravello', 'Le Sirenuse, Positano']),
    ],
  },
  {
    group: 'Greece and the Balearics',
    items: [
      ...at('Mykonos', ['Cavo Tagoo Mykonos', 'Santa Marina Mykonos', 'Bill & Coo Mykonos']),
      ...at('Santorini', ['Canaves Oia']),
      ...at('Peloponnese', ['Amanzoe']),
      ...at('Ibiza', ['Six Senses Ibiza', 'Nobu Hotel Ibiza Bay']),
      ...at('Mallorca', ['Belmond La Residencia, Deià', 'Cap Rocat']),
    ],
  },
  { group: 'Dubai', items: at('Dubai', ['Burj Al Arab', 'Atlantis The Royal', "One&Only One Za'abeel", 'Bulgari Resort Dubai', 'Armani Hotel Dubai', 'Four Seasons Resort Dubai at Jumeirah Beach']) },
  { group: 'New York', items: at('New York', ['The Mark', 'The Carlyle', 'Aman New York', 'The Peninsula New York', 'The Pierre', 'The St. Regis New York', 'Four Seasons Hotel New York Downtown']) },
  { group: 'Hong Kong and Singapore', items: [...at('Hong Kong', ['The Peninsula Hong Kong', 'Rosewood Hong Kong', 'Four Seasons Hotel Hong Kong', 'Mandarin Oriental, Hong Kong', 'The Upper House']), ...at('Singapore', ['Raffles Singapore', 'Capella Singapore', 'The Fullerton Bay Hotel'])] },
];
