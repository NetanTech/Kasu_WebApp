import { apiRequest } from "./client";
import { resolveBusinessId } from "./businesses";

export type Product = {
  id: string;
  name: string;
  unit: string | null;
  category: string | null;
};

async function businessPath(suffix: string): Promise<string> {
  const id = await resolveBusinessId();
  if (!id) throw new Error("No business selected. Finish onboarding first.");
  return `/v1/businesses/${id}${suffix}`;
}

export async function listProducts(): Promise<Product[]> {
  const path = await businessPath("/products");
  return apiRequest<Product[]>(path, { auth: true });
}

export async function createProduct(input: {
  name: string;
  unit?: string;
  category?: string;
}): Promise<Product> {
  const path = await businessPath("/products");
  return apiRequest<Product>(path, {
    method: "POST",
    auth: true,
    body: {
      name: input.name,
      unit: input.unit || undefined,
      category: input.category || undefined,
    },
  });
}

export async function updateProduct(
  productId: string,
  input: { name?: string; unit?: string | null; category?: string | null },
): Promise<Product> {
  const path = await businessPath(`/products/${productId}`);
  return apiRequest<Product>(path, {
    method: "PATCH",
    auth: true,
    body: input,
  });
}
