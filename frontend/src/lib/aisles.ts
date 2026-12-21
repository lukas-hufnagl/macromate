/**
 * Ordnet Zutaten grob den Bereichen im Supermarkt zu, damit die Liste
 * in Lauf-Reihenfolge gelesen werden kann. Bewusst einfach gehalten.
 */

export type Aisle = 'produce' | 'fridge' | 'meat' | 'pantry' | 'own';

export const AISLE_ORDER: Aisle[] = ['produce', 'fridge', 'meat', 'pantry', 'own'];

const PANTRY_FIRST = ['kokosmilch', 'erdnussbutter', 'mandelmilch', 'hafermilch', 'tomatenmark', 'passata', 'kichererbsen', 'dose', 'brühe'];
const MEAT = ['hähnchen', 'huhn', 'pute', 'rind', 'schwein', 'hack', 'lachs', 'thunfisch', 'fisch', 'garnele', 'shrimp', 'speck', 'schinken', 'wurst', 'steak', 'forelle', 'kabeljau', 'chicken', 'beef', 'salmon'];
const FRIDGE = ['milch', 'joghurt', 'quark', 'skyr', 'käse', 'feta', 'mozzarella', 'parmesan', 'butter', 'sahne', 'tofu', 'frischkäse', 'schmand', 'eier', 'ei', 'egg', 'cheese', 'yogurt'];
const PRODUCE = [
  'apfel', 'äpfel', 'banane', 'beere', 'zitrone', 'limette', 'tomate', 'gurke', 'paprika', 'zucchini', 'karotte', 'möhre',
  'zwiebel', 'knoblauch', 'salat', 'spinat', 'brokkoli', 'blumenkohl', 'kartoffel', 'kürbis', 'pilz', 'champignon',
  'avocado', 'ingwer', 'petersilie', 'basilikum', 'koriander', 'schnittlauch', 'lauch', 'sellerie', 'mango', 'orange',
  'birne', 'traube', 'kräuter', 'aubergine', 'rucola', 'kohl', 'obst', 'gemüse', 'onion', 'garlic', 'pepper',
];

function matches(name: string, keywords: string[]): boolean {
  return keywords.some((k) => (k.length <= 3 ? new RegExp(`(^|\\s)${k}(\\s|$)`).test(name) : name.includes(k)));
}

export function aisleFor(rawName: string): Aisle {
  const name = rawName.toLowerCase();
  if (matches(name, PANTRY_FIRST)) return 'pantry';
  if (matches(name, MEAT)) return 'meat';
  if (matches(name, FRIDGE)) return 'fridge';
  if (matches(name, PRODUCE)) return 'produce';
  return 'pantry';
}
