export type Category = '김밥' | '면' | '분식' | '식사'

export type Tab = '전체' | Category

export type Menu = {
  id: number
  name: string
  category: Category
  price: number
  emoji: string
  color: string
  desc: string
}

export type CartItem = Menu & { count: number }

export type OrderInfo = { count: number; total: number }
