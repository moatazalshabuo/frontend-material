import { useState } from "react";
// import { Product } from "../Models/product";
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { API_BASE_URL } from "../consent/api";
interface Filter {
    search:string | undefined;
    level:string | undefined;
    status:string | undefined
}

export function useSearch() {
    const [ filter , setFilter ] = useState<Filter>({search:'',level:undefined,status:undefined})

    const mutation = useMutation({
        mutationKey:['search'],
    mutationFn: async (filters: Filter) => {
      const response = await axios.get(API_BASE_URL+'/products/', {
        params: {
          search: filters.search,
          level: filters.level,
          status: filters.status,
        },
      });
      return response.data;
    },
  });

  return {
    filter,
    setFilter,
    mutation
  }
}