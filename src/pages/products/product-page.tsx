import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/common/page-title";
import { EmptyList, ErrorMessage, Loading } from "@/components/common/query-status";
import { DeleteDialog } from "@/components/common/delete-dialog";
import { useDeleteProduct, useProducts } from "@/cases/products/hooks/use-product";
import { ProductTable } from "@/cases/products/components/product-table";
import { ProductDialog } from "@/cases/products/components/product-dialog";
import { CategorySelect } from "@/cases/products/components/category-select";
import type { ProductDTO } from "@/cases/products/dtos/product.dto";

export function ProductPage() {
  // Filtro por categoria na URL: /products?categoryId=...
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('categoryId') ?? undefined;

  const { data: products = [], isLoading, isError, refetch } = useProducts(categoryId);
  const deleteProduct = useDeleteProduct();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductDTO | null>(null);
  const [productToDelete, setProductToDelete] = useState<ProductDTO | null>(null);

  function handleFilter(id: string) {
    setSearchParams(id ? { categoryId: id } : {});
  }

  function handleNew() {
    setSelectedProduct(null);
    setDialogOpen(true);
  }

  function handleEdit(product: ProductDTO) {
    setSelectedProduct(product);
    setDialogOpen(true);
  }

  function handleDelete() {
    if (productToDelete) {
      deleteProduct.mutate(productToDelete.id, {
        onSuccess: () => setProductToDelete(null)
      });
    }
  }

  return (
    <div>
      <PageTitle title="Produtos">
        <div>
          <CategorySelect
            value={categoryId ?? ''}
            onChange={handleFilter}
            emptyLabel="Todas as categorias"
          />
        </div>
        <Button onClick={handleNew}>
          <Plus /> Novo produto
        </Button>
      </PageTitle>

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <ErrorMessage onRetry={refetch} />
      ) : products.length === 0 ? (
        <EmptyList message="Nenhum produto encontrado." />
      ) : (
        <ProductTable
          products={products}
          onEdit={handleEdit}
          onDelete={setProductToDelete}
        />
      )}

      <ProductDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        product={selectedProduct}
      />

      <DeleteDialog
        open={!!productToDelete}
        title="Excluir produto"
        description={`Deseja realmente excluir o produto "${productToDelete?.name}"?`}
        isPending={deleteProduct.isPending}
        onConfirm={handleDelete}
        onCancel={() => setProductToDelete(null)}
      />
    </div>
  )
}
