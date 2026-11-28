import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/common/page-title";
import { EmptyList, ErrorMessage, Loading } from "@/components/common/query-status";
import { DeleteDialog } from "@/components/common/delete-dialog";
import { useCategories, useDeleteCategory } from "@/cases/categories/hooks/use-category";
import { CategoryTable } from "@/cases/categories/components/category-table";
import { CategoryDialog } from "@/cases/categories/components/category-dialog";
import type { CategoryDTO } from "@/cases/categories/dtos/category.dto";

export function CategoryPage() {
  const { data: categories = [], isLoading, isError, refetch } = useCategories();
  const deleteCategory = useDeleteCategory();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryDTO | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<CategoryDTO | null>(null);

  function handleNew() {
    setSelectedCategory(null);
    setDialogOpen(true);
  }

  function handleEdit(category: CategoryDTO) {
    setSelectedCategory(category);
    setDialogOpen(true);
  }

  function handleDelete() {
    if (categoryToDelete) {
      deleteCategory.mutate(categoryToDelete.id, {
        onSuccess: () => setCategoryToDelete(null)
      });
    }
  }

  return (
    <div>
      <PageTitle title="Categorias">
        <Button onClick={handleNew}>
          <Plus /> Nova categoria
        </Button>
      </PageTitle>

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <ErrorMessage onRetry={refetch} />
      ) : categories.length === 0 ? (
        <EmptyList message="Nenhuma categoria cadastrada." />
      ) : (
        <CategoryTable
          categories={categories}
          onEdit={handleEdit}
          onDelete={setCategoryToDelete}
        />
      )}

      <CategoryDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        category={selectedCategory}
      />

      <DeleteDialog
        open={!!categoryToDelete}
        title="Excluir categoria"
        description={`Deseja realmente excluir a categoria "${categoryToDelete?.name}"?`}
        isPending={deleteCategory.isPending}
        onConfirm={handleDelete}
        onCancel={() => setCategoryToDelete(null)}
      />
    </div>
  )
}
