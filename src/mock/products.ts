import type { Category, Product, RecipeIngredient } from "@/types";

export const mockCategories: Category[] = [
  {
    id: "cat1",
    name: "Beverages",
    children: [
      { id: "cat1-1", name: "Hot Drinks", parentId: "cat1" },
      { id: "cat1-2", name: "Cold Drinks", parentId: "cat1" },
    ],
  },
  {
    id: "cat2",
    name: "Food",
    children: [
      { id: "cat2-1", name: "Main Dishes", parentId: "cat2" },
      { id: "cat2-2", name: "Appetizers", parentId: "cat2" },
      { id: "cat2-3", name: "Desserts", parentId: "cat2" },
    ],
  },
  {
    id: "cat3",
    name: "Raw Ingredients",
    children: [
      { id: "cat3-1", name: "Dairy", parentId: "cat3" },
      { id: "cat3-2", name: "Produce", parentId: "cat3" },
    ],
  },
];

export const mockProducts: Product[] = [
  {
    id: "p1",
    name: "Espresso",
    categoryId: "cat1-1",
    categoryName: "Hot Drinks",
    price: 3.5,
    stock: 200,
    criticalThreshold: 50,
    unit: "servings",
  },
  {
    id: "p2",
    name: "Cappuccino",
    categoryId: "cat1-1",
    categoryName: "Hot Drinks",
    price: 4.5,
    stock: 180,
    criticalThreshold: 40,
    unit: "servings",
  },
  {
    id: "p3",
    name: "Iced Latte",
    categoryId: "cat1-2",
    categoryName: "Cold Drinks",
    price: 5.0,
    stock: 15,
    criticalThreshold: 20,
    unit: "servings",
  },
  {
    id: "p4",
    name: "Caesar Salad",
    categoryId: "cat2-1",
    categoryName: "Main Dishes",
    price: 12.0,
    stock: 45,
    criticalThreshold: 10,
    unit: "portions",
  },
  {
    id: "p5",
    name: "Grilled Chicken",
    categoryId: "cat2-1",
    categoryName: "Main Dishes",
    price: 16.5,
    stock: 8,
    criticalThreshold: 15,
    unit: "portions",
  },
  {
    id: "p6",
    name: "Bruschetta",
    categoryId: "cat2-2",
    categoryName: "Appetizers",
    price: 8.0,
    stock: 30,
    criticalThreshold: 10,
    unit: "portions",
  },
  {
    id: "p7",
    name: "Tiramisu",
    categoryId: "cat2-3",
    categoryName: "Desserts",
    price: 7.5,
    stock: 5,
    criticalThreshold: 8,
    unit: "portions",
  },
  {
    id: "p8",
    name: "Milk (1L)",
    categoryId: "cat3-1",
    categoryName: "Dairy",
    price: 2.5,
    stock: 12,
    criticalThreshold: 20,
    unit: "liters",
  },
];

export const mockRecipes: Record<string, RecipeIngredient[]> = {
  p2: [
    { ingredientId: "p1", ingredientName: "Espresso", quantity: 1, unit: "shot" },
    { ingredientId: "p8", ingredientName: "Milk (1L)", quantity: 0.15, unit: "liters" },
  ],
  p3: [
    { ingredientId: "p1", ingredientName: "Espresso", quantity: 2, unit: "shots" },
    { ingredientId: "p8", ingredientName: "Milk (1L)", quantity: 0.2, unit: "liters" },
  ],
};
