import { StoreType } from "../../Models/Store";
import { FaStore, FaHome } from "react-icons/fa";
import { useEffect, useState } from "react";

import "../../style/animations.css";
import { LoadingSkeleton } from "../../components/feedback/LoadingSkCompoents";
import StoreCard from "../../components/Store/StoreCard";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { API_BASE_URL } from "../../consent/api";
import { EmptyState } from "../../components/feedback/EmptyState";
import { useNavigate } from "react-router";
import PageHead from "../../components/ui/pageHead/pageHead";

export default function StoresPage() {
  const [stores, setStores] = useState<StoreType[]>([]);
  const navigator = useNavigate()
  // Get data from API only
  const mutation = useMutation({
    mutationKey: ["all"],
    mutationFn: async () => await axios.get(API_BASE_URL + "/stores"),
    onSuccess: (data) => {
      setStores(data.data);
    },
  });

  useEffect(() => {
    mutation.mutate();
  }, []);



  // Initial State Component (before any search)
  //   const InitialState = () => (
  //     <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
  //       <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
  //         <FaStore className="text-blue-500 text-xl" />
  //       </div>
  //       <h3 className="text-lg font-medium text-slate-900 mb-2">
  //         Store Management System
  //       </h3>
  //       <p className="text-slate-500 mb-6">
  //         Use the search filters above to find specific stores, or click search
  //         to view all available stores in your system.
  //       </p>
  //       {/* <button
  //         onClick={handleSearch}
  //         className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
  //       >
  //         <FaSearch className="mr-2 text-xs" />
  //         Load Stores Data
  //       </button> */}
  //     </div>
  //   );
  if (mutation.isSuccess && stores.length == 0)
    return (
      <EmptyState
        icon={<FaStore className="text-blue-400 text-xl"></FaStore>}
        message='"No stores data available. Start by adding stores to your system."'
      >
        <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
         <FaHome className="mr-2 text-xs" />
         Go Home 
        </button>
      </EmptyState>
    );
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      {/* <PageBreadcrumb pageTitle="Stores"></PageBreadcrumb> */}
      <PageHead title="Stores" detils="Shows All Stores That Are Regester in the platform"></PageHead>
      {/* Content Area */}
      <div className="px-6 py-4">
        <div>
          <div className="flex gap-4">
            {/* <StoreFilterSearch list_categories={categories} list_locations={locations} /> */}
            {mutation.isPending ? (
              <LoadingSkeleton ArrayCount={10} />
            ) : (
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {stores.map((store: StoreType, index: number) => (
                  <StoreCard key={index} store={store} onView={(store)=>navigator('/store/'+store.id)}/>
                ))}
              </div>
            )}
          </div>

          {/* <Stack spacing={1} className="m-4">
              <Pagination
                className="justify-center m-4"
                onChange={(
                  event: React.ChangeEvent<unknown>,
                  value: number
                ) => {
                  set_filter({ ...filter, page: value });
                }}
                page={filter.page! | 1}
                count={countData}
                variant="outlined"
                shape="rounded"
              />
            </Stack> */}
        </div>
      </div>
    </div>
  );
}
