export interface StoreType {
    id:number,
    name:string,
    image:string
}


// Type definitions
export interface UserModel {
  id: number;
  name: string;
}



export type RequestStatus = "pending" | "sent" | "returned" | "cancelled";
export type ItemStatus = "pending" | "in_progress";
export type Priority = "High" | "Medium" | "Low";
export type RequestType = "buy" | "borrowing";

export interface ExternalRequest {
  id: number;
  store: StoreType;
  created_by: UserModel;
  created_at: string;
  status: RequestStatus;
  items_count: number;
}


export interface NewItemForm {
  item_id?:number;
  name_item: string;
  quantity: number;
  priority: Priority;
  wanted_date: string;
  description: string;
}

export interface NewRequestForm {
  store_id: number;
}