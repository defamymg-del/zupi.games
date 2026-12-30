export interface Credit { title: string; author: string; license: string; use: string }
const f = (title: string, author: string, license: string, use: string): Credit => ({ title, author, license, use })
/** Todas las fotos vienen de Wikimedia Commons y están recortadas y retocadas. */
export const CREDITS: Credit[] = [
  f('Gabacool Provisions - July 2024 - Sarah Stierch 04.jpg', 'Sarah Stierch', 'CC0', 'Classica'),
  f('Gabacool Provisions - July 2024 - Sarah Stierch 07.jpg', 'Sarah Stierch', 'CC0', 'Smoke'),
  f('Pizza (48835114221).jpg', 'Dale Cruse', 'CC BY 2.0', 'Inferno'),
  f('Pizza (48835285392).jpg', 'Dale Cruse', 'CC BY 2.0', 'Verde'),
  f('Pizza (47955835928).jpg', 'Dale Cruse', 'CC BY 2.0', 'Golden'),
  f('Pizza (47936725221).jpg', 'Dale Cruse', 'CC BY 2.0', 'Truffle'),
  f('2018-12-27-Trüffelscheiben-1293.jpg', 'Superbass', 'CC BY-SA 4.0', 'Trufa'),
  f('Red onion cross section 03.jpg', 'Amada44', 'CC BY-SA 3.0', 'Cebolla'),
  f('Mozzarella fior di latte.jpg', 'Rizzelli Stefania', 'CC BY-SA 4.0', 'Mozzarella'),
  f('Zwei Sorten Cheddar.jpg', 'GeoTrinity', 'CC BY-SA 3.0', 'Cheddar'),
  f('Vegetarian pepperoni.jpg', 'Thriving Vegetarian', 'CC BY 2.0', 'Pepperoni'),
  f('Basil 2.png', 'Tiia Monto', 'CC BY-SA 4.0', 'Albahaca'),
  f('Basilikum.jpg', 'miss pupik', 'CC BY 2.0', 'Albahaca'),
  f('Agaricus bisporus Zuchtchampignon2.jpg', 'böhringer friedrich', 'CC BY-SA 2.5', 'Champiñones'),
  f('Red Pepper - on white.jpg', 'Nevit Dilmen, Amada44', 'CC BY-SA 3.0', 'Guindillas'),
  f('Large Cayenne.jpg', 'André Karwath', 'CC BY-SA 2.5', 'Guindillas'),
  f('Tomates cerises Luc Viatour.jpg', 'Luc Viatour', 'CC BY-SA 3.0', 'Tomates cherry'),
  f('Tomato slice.jpg', 'Flik R', 'CC BY 2.0', 'Tomate'),
  f('Roquefort.jpg', 'Nataraja', 'CC BY-SA 3.0', 'Queso azul'),
  f('Gorgonzola 1.jpg', 'Dominik Hundhammer', 'CC BY-SA 3.0', 'Gorgonzola'),
  f('Parmigiano reggiano piece.jpg', 'Dominik Hundhammer', 'CC BY-SA 3.0', 'Parmesano'),
  f('Bacon.jpg', 'Porge', 'CC BY-SA 3.0', 'Bacon'),
  f('Garlic.jpg', 'Donovan Govan', 'CC BY-SA 3.0', 'Ajo'),
  f('Grilled chicken with pomegranate and lemon served on a black stone plate.jpg', 'Shixart1985', 'CC BY 2.0', 'Pollo'),
  f('Grilled chicken with lemon and herbs served on a dark platter.jpg', 'Shixart1985', 'CC BY 2.0', 'Pollo'),
]
export const commons = (title: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(title.replace(/ /g, '_'))}`
