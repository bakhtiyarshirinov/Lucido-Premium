export type Category = 'ayaqqabi' | 'geyim' | 'aksessuarlar'

export interface Product {
  id: number
  name: string
  brand: string
  category: Category
  slug: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Walk Loafer',
    brand: 'Loro Piana',
    category: 'ayaqqabi',
    slug: 'loro-piana-walk-loafer',
  },
  {
    id: 2,
    name: 'Summer Run Sneaker',
    brand: 'Loro Piana',
    category: 'ayaqqabi',
    slug: 'loro-piana-summer-run-sneaker',
  },
  {
    id: 3,
    name: 'Penny Loafer',
    brand: 'Hermès',
    category: 'ayaqqabi',
    slug: 'hermes-penny-loafer',
  },
  {
    id: 4,
    name: 'Milano T-Shirt',
    brand: 'Emporio Armani',
    category: 'geyim',
    slug: 'ea-milano-tshirt',
  },
  {
    id: 5,
    name: 'İtalyan Kostyumu',
    brand: 'Emporio Armani',
    category: 'geyim',
    slug: 'ea-italian-suit',
  },
  {
    id: 6,
    name: 'Tracksuit Dəst',
    brand: 'Billionaire',
    category: 'geyim',
    slug: 'billionaire-tracksuit',
  },
  {
    id: 7,
    name: 'Dəri Gödəkçə',
    brand: 'Billionaire',
    category: 'geyim',
    slug: 'billionaire-leather-jacket',
  },
  {
    id: 8,
    name: 'Couture Kostyum',
    brand: 'Brioni',
    category: 'geyim',
    slug: 'brioni-couture-suit',
  },
  {
    id: 9,
    name: 'İpək Köynək',
    brand: 'Brioni',
    category: 'geyim',
    slug: 'brioni-silk-shirt',
  },
]
