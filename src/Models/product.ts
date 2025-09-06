import { StoreType } from "./Store";

export interface Product {
  id: number;
  name: string;
  quantity: number;
  store: StoreType;
  status:string;
  purchase_date: string;
  manufacture_year: string;
  search_field: string;
  level1:string;
  level2:string;
  level3:string;
  level4:string;
  level5:string;
  expire_date:string;
}