import { useQuery } from "@tanstack/react-query";
import { simulateDelay } from "@/lib/api-client";
import { mockCategories, mockProducts, mockRecipes } from "@/mock/products";
import type { RecipeIngredient } from "@/types";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      await simulateDelay();
      return mockCategories;
    },
  });
}

export function useProducts(categoryId?: string) {
  return useQuery({
    queryKey: ["products", categoryId],
    queryFn: async () => {
      await simulateDelay();
      if (categoryId) {
        return mockProducts.filter((p) => p.categoryId === categoryId);
      }
      return mockProducts;
    },
  });
}

export function useRecipe(productId: string) {
  return useQuery({
    queryKey: ["recipes", productId],
    queryFn: async () => {
      await simulateDelay();
      return (mockRecipes[productId] ?? []) as RecipeIngredient[];
    },
    enabled: !!productId,
  });
}
