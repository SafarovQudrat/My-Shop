import { useState } from "react";
import { ChevronRight, ChefHat } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { DataTable } from "@/components/shared/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn, formatCurrency } from "@/lib/utils";
import { useCategories, useProducts, useRecipe } from "@/hooks/useProducts";
import type { Category, Product } from "@/types";

export function CatalogPage() {
  const { data: categories } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const { data: products, isLoading } = useProducts(selectedCategory);
  const [recipeProduct, setRecipeProduct] = useState<Product | null>(null);
  const { data: recipe } = useRecipe(recipeProduct?.id ?? "");

  const renderCategory = (cat: Category, depth = 0) => (
    <div key={cat.id}>
      <button
        onClick={() => setSelectedCategory(cat.id)}
        className={cn(
          "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent",
          selectedCategory === cat.id && "bg-primary/10 text-primary font-medium",
        )}
        style={{ paddingLeft: `${12 + depth * 16}px` }}
      >
        {cat.children && cat.children.length > 0 && (
          <ChevronRight className="h-3 w-3 shrink-0" />
        )}
        {cat.name}
      </button>
      {cat.children?.map((child) => renderCategory(child, depth + 1))}
    </div>
  );

  if (isLoading) return <div className="text-muted-foreground">Loading...</div>;

  return (
    <div>
      <PageHeader
        title="Catalog / Inventory"
        description="Manage products, categories, and recipes"
      />

      <div className="flex gap-6">
        <Card className="w-64 shrink-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Categories</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[500px] px-3 pb-3">
              <button
                onClick={() => setSelectedCategory(undefined)}
                className={cn(
                  "flex w-full items-center rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent mb-1",
                  !selectedCategory && "bg-primary/10 text-primary font-medium",
                )}
              >
                All Products
              </button>
              {categories?.map((cat) => renderCategory(cat))}
            </ScrollArea>
          </CardContent>
        </Card>

        <div className="flex-1">
          <DataTable
            data={products ?? []}
            searchKey="name"
            searchPlaceholder="Search products..."
            columns={[
              { key: "name", header: "Product", render: (p) => p.name },
              {
                key: "category",
                header: "Category",
                render: (p) => p.categoryName,
              },
              {
                key: "price",
                header: "Price",
                render: (p) => formatCurrency(p.price),
              },
              {
                key: "stock",
                header: "Stock",
                render: (p) => {
                  const isCritical = p.stock <= p.criticalThreshold;
                  return (
                    <span className={isCritical ? "text-destructive font-medium" : ""}>
                      {p.stock} {p.unit}
                      {isCritical && (
                        <Badge variant="destructive" className="ml-2">
                          Critical
                        </Badge>
                      )}
                    </span>
                  );
                },
              },
              {
                key: "threshold",
                header: "Critical Threshold",
                render: (p) => `${p.criticalThreshold} ${p.unit}`,
              },
              {
                key: "recipe",
                header: "Recipe",
                render: (p) => (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setRecipeProduct(p);
                    }}
                  >
                    <ChefHat className="h-4 w-4" />
                  </Button>
                ),
              },
            ]}
          />
        </div>
      </div>

      <Dialog open={!!recipeProduct} onOpenChange={() => setRecipeProduct(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Recipe: {recipeProduct?.name}</DialogTitle>
            <DialogDescription>
              Raw ingredients consumed per unit sold
            </DialogDescription>
          </DialogHeader>
          {recipe && recipe.length > 0 ? (
            <div className="space-y-2">
              {recipe.map((ing) => (
                <div
                  key={ing.ingredientId}
                  className="flex justify-between rounded-md border p-3 text-sm"
                >
                  <span>{ing.ingredientName}</span>
                  <span className="font-medium">
                    {ing.quantity} {ing.unit}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground py-4 text-center">
              No recipe defined for this product.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
