import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    name: string;
    description: string;
    imageUrl: string;
    price: bigint;
}
export interface backendInterface {
    addProduct(id: string, product: Product): Promise<void>;
    deleteProduct(id: string): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getProduct(id: string): Promise<Product>;
    seedProducts(products: Array<[string, Product]>): Promise<void>;
    updateProduct(id: string, product: Product): Promise<void>;
}
