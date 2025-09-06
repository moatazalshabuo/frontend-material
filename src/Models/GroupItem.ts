export interface Company {
  id: number;
  name: string;
  image: string;
  matching_items: number;
}

export interface DuplicatedGroup {
  levels: string[];
  companies: Company[];
  count: number;
}
