export type SizeClass = "small" | "large";

export type DeliveryMethod = "inpost" | "dpd" | "dhl" | "personal";

export type OrderStatus =
  | "new"
  | "confirmed"
  | "in_progress"
  | "sent"
  | "done"
  | "cancelled";

export type PaymentStatus = "pending" | "paid";

export interface OrderItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface DeliveryAddress {
  street?: string;
  city?: string;
  zip?: string;
  paczkomat_id?: string;
}

export interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  size_class: SizeClass;
}
export type CategoryInsert = Omit<CategoryRow, "id"> & { id?: string };
export type CategoryUpdate = Partial<CategoryInsert>;

export interface ProductRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  category_id: string | null;
  images: string[];
  size_class: SizeClass;
  stock: number;
  is_active: boolean;
  created_at: string;
}
export type ProductInsert = Omit<ProductRow, "id" | "created_at"> & {
  id?: string;
  created_at?: string;
};
export type ProductUpdate = Partial<ProductInsert>;

export interface OrderRow {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  delivery_method: DeliveryMethod;
  delivery_address: DeliveryAddress | null;
  items: OrderItem[];
  subtotal: number;
  delivery_cost: number;
  total: number;
  notes: string | null;
  status: OrderStatus;
  payment_status: PaymentStatus;
  tracking_number: string | null;
  created_at: string;
}
export type OrderInsert = Omit<
  OrderRow,
  "id" | "order_number" | "created_at" | "status" | "payment_status" | "tracking_number"
> & {
  id?: string;
  order_number?: string;
  status?: OrderStatus;
  payment_status?: PaymentStatus;
  tracking_number?: string | null;
  created_at?: string;
};
export type OrderUpdate = Partial<Omit<OrderRow, "id">>;

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: CategoryRow;
        Insert: CategoryInsert;
        Update: CategoryUpdate;
      };
      products: {
        Row: ProductRow;
        Insert: ProductInsert;
        Update: ProductUpdate;
      };
      orders: {
        Row: OrderRow;
        Insert: OrderInsert;
        Update: OrderUpdate;
      };
    };
  };
}

export type Category = CategoryRow;
export type Product = ProductRow & { category?: Category | null };
export type Order = OrderRow;
