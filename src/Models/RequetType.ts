import { Product } from "./product";
import { ExternalRequest, StoreType } from "./Store";
import { UserProfile } from "./user";

export interface RequestType {
  id: number;
  store: StoreType;
  item: Product;
  type_request: "buy" | "borrow";
  quantity: number;
  detiles: string | null;
  status: "pending" | "approved" | "rejected" | "in_progress" | "completed" | "cancelled";
  borrow_date: string | null;
  return_date: string | null;
  created_at: string;
  created_by: UserProfile | undefined;
}



export interface ExternalItemPayload {
  request: string | number;
  item: string | number | null;
  name_item: string;
  quantity: number;
  paiorty: 'High' | 'Medium' | 'Low';
  wanted_date: string | null;
  for_date: string | null;
  description: string;
  title_type: 'buy' | 'borrowing'; // تغيير اسم الخاصية ليتطابق مع الـ Model
  status: 'pending' | 'in_progress';
}

export interface ExternalItem {
  id: number;
  request: ExternalRequest;
  item: Product;
  name_item: string;
  quantity: number;
  paiorty: 'High' | 'Medium' | 'Low';
  paiorty_display: string;
  status: 'pending' | 'in_progress';
  status_display: string;
  wanted_date: string; // ISO-8601
  for_date: string | null; // ISO-8601
  description: string;
  types: TypeItemRequest[];
}
export interface TypeItemRequest {
  id: number;
  title_type: 'buy' | 'borrowing';
  title_type_display: string;
}