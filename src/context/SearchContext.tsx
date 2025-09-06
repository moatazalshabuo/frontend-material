import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

import { API_BASE_URL } from "../consent/api";
import axios from "axios";
import { Product } from "../Models/product";
import { axiosInstance } from "../hooks/Axios";

interface Filter {
  search: string | undefined;
  level: string[] ;
  status: string[];
  page: number | null;
  store: number[];
  from_year: string | "";
  to_year: string | "";
  order:string | '';
}

type contextProps = {
  mutation: UseMutationResult<any, any, any, any>;
  mutationUpdate: UseMutationResult<any, any, any, any>;
  products:Product[];
  filter: Filter;
  isloading:boolean;
  set_filter: (data_filter: Filter) => void;
  handleFilter:(filter:Filter)=>void;
  handleReset: () => void;
  handleSearch: (input:string) => void;
  handlegetNextPage: (value:number) => void;
};
const SearchContext = createContext<contextProps | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<Filter>({
    search: "",
    level: [],
    status: [],
    order:'',
    page: null,
    store: [],
    from_year: "",
    to_year: "",
  });
  const [products,setProducts] = useState<Product[]>([])
  const [isloading, setIsloading] = useState<boolean>(false);
  const mutation = useMutation({
    mutationKey: ["search"],
    mutationFn: async (filters: Filter) => {
      const response = await axiosInstance("products", {
        params: {
          search: filters.search,
          level: filters.level,
          status: filters.status,
          order:filters.order,
          store:filters.store,
          page:filters.page,
          year_from:filters.from_year,
          year_to:filters.to_year
        },
      });
      setProducts(response.data['results'])
      return response.data;
    },
    onMutate:()=>{
      setIsloading(true)
    },
    onSettled:()=>{
      setTimeout(()=>{
        setIsloading(false)
      },1000)
    }
  });

  const mutationUpdate = useMutation({
    mutationKey: ["search"],
    mutationFn: async (filters: Filter) => {
      const response = await axios.get(API_BASE_URL + "/products/", {
        params: {
          search: filters.search,
          level: filters.level,
          status: filters.status,
        }, 
      });
      return response.data;
    },
  });

  const  handleSearch =  (input:string) => {
    var data = {level: [],
                  status: [],
                  page: null,
                  order:'',
                  store: [],
                  from_year: "",
                  to_year: "",
                  search:input}
    setFilter(data)
     mutation.mutate(data);
    // console.log(mutation.data)
  };

  const handleFilter=(filter:Filter)=>{
    console.log(filter)
    setFilter(filter)
    mutation.mutate(filter)
  }
  const handlegetNextPage = (value:number) => {
    setTimeout(() => mutation.mutate({...filter,page:value}), 500);
    // console.log(mutation.data)
  };
  const handleReset = () => {
    set_filter({
      search: "",
      order:'',
      
      level: [],
      status: [],
      page: null,
      store: [],
      from_year: "",
      to_year: "",
    });
    mutation.reset();
  };
  function set_filter(filter: Filter) {
    setFilter(filter);
  }

  useEffect(()=>{
    if(filter.page != null)
      handlegetNextPage(filter.page!)
  },[filter.page])

  return (
    <SearchContext.Provider
      value={{
        mutation,
        mutationUpdate,
        filter,
        isloading,
        set_filter,
        handleSearch,
        handleReset,
        handlegetNextPage,
        products,        
        handleFilter
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context)
    throw new Error("useSearchContext must be used within SearchProvider");
  return context;
};
