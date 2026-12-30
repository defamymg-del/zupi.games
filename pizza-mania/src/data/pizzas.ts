export type SizeId = 'S' | 'M' | 'L'
export type RGB = [number, number, number]

export interface Palette {
  base: string; light: string; deep: string
  /** Color de las letras gigantes. */
  letter: string
  /** Color del texto y los controles sobre este fondo. */
  ink: string
  /** Tono de la luz que baña la pizza. */
  glow: string
}
export interface Ingredient { id: string; name: string }
export interface Pizza {
  id: string; name: string; style: string; text: string; price: number
  ingredients: Ingredient[]; palette: Palette
  /** Sprites del atlas que flotan, en orden de hueco (ver stage/ingredients.ts). */
  floats: string[]; dust: [string, string]
  mirror: boolean; seed: number
}

export const PIZZAS: Pizza[] = [
  {
    id: 'classica', name: 'CLASSICA', style: 'Margarita', price: 11.9,
    text: 'Tomate, mozzarella fundida y albahaca sobre una masa de borde alto. La de siempre.',
    ingredients: [{ id: 'mozzarella', name: 'Mozzarella' }, { id: 'tomate', name: 'Tomate' }, { id: 'albahaca', name: 'Albahaca' }],
    palette: { base: '#C4121A', light: '#EC3A2E', deep: '#6E060D', letter: '#FFF1DC', ink: '#FFF4E4', glow: '#FFE3C2' },
    floats: ['basil1', 'mozzaA', 'basil4', 'cherry2', 'mozzaB', 'basil1', 'cherry3', 'cherry3', 'mozzaB', 'basil1', 'rodaja', 'cherry2', 'basil4', 'mozzaA', 'basil1', 'basil4', 'cherry3', 'mozzaA'],
    dust: ['#2F6B1E', '#FFE9C9'], mirror: false, seed: 11,
  },
  {
    id: 'inferno', name: 'INFERNO', style: 'Pepperoni picante', price: 14.9,
    text: 'Pepperoni crujiente en los bordes y guindillas enteras. Pica, y pica de verdad.',
    ingredients: [{ id: 'pepperoni', name: 'Pepperoni' }, { id: 'guindillas', name: 'Guindillas' }, { id: 'mozzarella', name: 'Mozzarella' }],
    palette: { base: '#5C0A0C', light: '#A3240F', deep: '#1F0203', letter: '#FF5F1F', ink: '#FFE9D6', glow: '#FFB27A' },
    floats: ['chili', 'pep1', 'mozzaA', 'chili2', 'pep1', 'chili', 'pep1', 'chili2', 'pep1', 'pep1', 'chili2', 'chili', 'pep1', 'chili', 'chili2', 'pep1', 'pep1', 'chili'],
    dust: ['#FF5A1F', '#D9260F'], mirror: true, seed: 23,
  },
  {
    id: 'verde', name: 'VERDE', style: 'Pesto', price: 15.9,
    text: 'Pesto en lugar de tomate, burrata que se abre con el calor y cherris cortados.',
    ingredients: [{ id: 'albahaca', name: 'Albahaca' }, { id: 'pesto', name: 'Pesto' }, { id: 'burrata', name: 'Burrata' }, { id: 'cherry', name: 'Tomates cherry' }],
    palette: { base: '#0A5C40', light: '#1A9468', deep: '#032A1C', letter: '#E3F1B8', ink: '#F1F7DF', glow: '#F3FFD2' },
    floats: ['basil1', 'cherry3', 'basil4', 'mozzaB', 'basil4', 'rodaja', 'basil1', 'mozzaA', 'basil1', 'cherry2', 'basil4', 'basil1', 'cherry3', 'rodaja', 'basil4', 'mozzaA', 'basil1', 'cherry2'],
    dust: ['#9CC83A', '#F2E9C4'], mirror: false, seed: 37,
  },
  {
    id: 'golden', name: 'GOLDEN', style: 'Cuatro quesos', price: 13.9,
    text: 'Cuatro quesos fundidos hasta dorarse. Suave primero, gorgonzola al final.',
    ingredients: [{ id: 'mozzarella', name: 'Mozzarella' }, { id: 'cheddar', name: 'Cheddar' }, { id: 'parmesano', name: 'Parmesano' }, { id: 'gorgonzola', name: 'Gorgonzola' }],
    palette: { base: '#F3B11A', light: '#FFD75A', deep: '#C27404', letter: '#6A2406', ink: '#381402', glow: '#FFF1C4' },
    floats: ['cheddar', 'gorgB', 'parm', 'mozzaB', 'roque', 'cheddar', 'parm', 'cheddar', 'mozzaA', 'roque', 'cheddar', 'parm', 'gorgA', 'gorgB', 'cheddar', 'mozzaB', 'roque', 'parm'],
    dust: ['#FFF3CE', '#B8620A'], mirror: true, seed: 41,
  },
  {
    id: 'smoke', name: 'SMOKE', style: 'Barbacoa', price: 16.9,
    text: 'Pollo glaseado, bacon y cebolla morada bajo hilos de salsa barbacoa.',
    ingredients: [{ id: 'pollo', name: 'Pollo' }, { id: 'bacon', name: 'Bacon' }, { id: 'cebolla', name: 'Cebolla' }, { id: 'barbacoa', name: 'Salsa barbacoa' }],
    palette: { base: '#2E1710', light: '#8A3D12', deep: '#0F0604', letter: '#F0873A', ink: '#FBE8D6', glow: '#FFB878' },
    floats: ['anillo1', 'polloB', 'cebolla', 'anillo2', 'bacon', 'polloD', 'anillo1', 'cebolla', 'polloC', 'bacon', 'polloB', 'anillo2', 'anillo1', 'polloA', 'bacon', 'polloC', 'cebolla', 'anillo1'],
    dust: ['#F08A3C', '#5A2A12'], mirror: false, seed: 53,
  },
  {
    id: 'truffle', name: 'TRUFFLE', style: 'Trufa', price: 19.9,
    text: 'Láminas de trufa negra, champiñones y lascas de parmesano sobre base blanca.',
    ingredients: [{ id: 'trufa', name: 'Trufa' }, { id: 'champinones', name: 'Champiñones' }, { id: 'parmesano', name: 'Parmesano' }],
    palette: { base: '#13100C', light: '#3D3019', deep: '#020201', letter: '#D9B25F', ink: '#F4E9D0', glow: '#FFE2A8' },
    floats: ['trufaB', 'champA', 'parm', 'trufaD', 'champB', 'trufaA', 'parm', 'champA', 'trufaB', 'trufaD', 'champB', 'parm', 'trufaA', 'trufaB', 'trufaA', 'champA', 'trufaB', 'champB'],
    dust: ['#E8C574', '#8D7440'], mirror: true, seed: 67,
  },
]

export const SIZES: { id: SizeId; name: string; cm: number; add: number; scale: number }[] = [
  { id: 'S', name: 'Pequeña', cm: 26, add: -2.5, scale: 0.92 },
  { id: 'M', name: 'Mediana', cm: 32, add: 0, scale: 1 },
  { id: 'L', name: 'Familiar', cm: 40, add: 4.5, scale: 1.07 },
]

export const EXTRAS: { id: string; name: string; price: number }[] = [
  { id: 'x-mozzarella', name: 'Mozzarella', price: 1.5 },
  { id: 'x-burrata', name: 'Burrata', price: 2.8 },
  { id: 'x-pepperoni', name: 'Pepperoni', price: 1.9 },
  { id: 'x-bacon', name: 'Bacon', price: 1.9 },
  { id: 'x-champinones', name: 'Champiñones', price: 1.4 },
  { id: 'x-guindillas', name: 'Guindillas', price: 0.9 },
  { id: 'x-trufa', name: 'Trufa', price: 4.5 },
]

export const pizzaById = (id: string) => PIZZAS.find((p) => p.id === id)
export const sizeById = (id: SizeId) => SIZES.find((s) => s.id === id) ?? SIZES[1]

const eur = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const money = (n: number) => `${eur.format(n)} €`
export const moneyParts = (n: number) => eur.format(n)

export const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
