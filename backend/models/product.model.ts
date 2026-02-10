export interface Product {
  _id?: string;
  productName: string;
  categoryId: string;
  unitPrice: number;
  unit: string;
  stockQty: number;
  supplierId: string;
  barcode: string;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
}
