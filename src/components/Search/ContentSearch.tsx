import ProductCard from "../Product/ProductCard";
import { Product } from "../../Models/product";
import { FaSearch, FaRedo, FaDatabase } from "react-icons/fa";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { memo, useEffect, useState } from "react";
import { LoadingSkeleton } from "../feedback/LoadingSkCompoents";
// import { LoadingStatsCards } from "../feedback/LoadigStateCardCom";
import { ErrorState } from "../feedback/ErrorCompents";
import FilterSearch from "../filter/FilterSearch";
import { useSearchContext } from "../../context/SearchContext";
import { StoreType } from "../../Models/Store";
import "../../style/animations.css";
import HandleProductAction from "./HandleBuyProduct";
import HandleBorrowProduct from "./HandleBorrowProduct";
import Button from "../ui/button/Button";
import { CloseIcon } from "../../icons";

export default memo(function ContentSearch() {
  const {
    filter,
    set_filter,
    mutation,
    handleFilter,
    handleReset,
    handleSearch,
    products,
    isloading,
  } = useSearchContext();
  const [levels, setLevels] = useState<string[]>([]);
  const [stores, setStores] = useState<StoreType[]>([]);
  const [status,setStatus ] = useState<string[]>([]);
  const [countData, setCountData] = useState(0);

  useEffect(() => {
    if (mutation.isSuccess) {
      setCountData(mutation.data["last_page"]);
      setLevels(mutation.data["list_levels"]);
      setStores(mutation.data["stores"]);
      
      set_filter({ ...filter });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [mutation.data]);

  useEffect(() => {
    mutation.mutate(filter);
  }, []);

  // console.log(axios.defaults.headers.common)
  
  // Empty State Component (when no results from API)
  const EmptyState = () => (
    <div className="bg-white rounded-lg border border-slate-200 p-12 text-center fade-in">
      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <FaSearch className="text-slate-400 text-xl" />
      </div>
      <h3 className="text-lg font-medium text-slate-900 mb-2">
        No Equipment Found
      </h3>
      <p className="text-slate-500 mb-6">
        {filter.search || filter.level || filter.status
          ? "No equipment matches your current search criteria. Try adjusting your filters."
          : "No equipment data available. Start by adding equipment to your inventory."}
      </p>
      <div className="flex items-center justify-center gap-3">
        {(filter.search || filter.level || filter.status) && (
          <button
            onClick={handleReset}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <FaRedo className="mr-2 text-xs" />
            Clear Filters
          </button>
        )}
        {/* <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
          <FaPlus className="mr-2 text-xs" />
          Add Equipment
        </button> */}
      </div>
    </div>
  );
  // Initial State Component (before any search)
  const InitialState = () => (
    <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <FaDatabase className="text-blue-500 text-xl" />
      </div>
      <h3 className="text-lg font-medium text-slate-900 mb-2">
        Equipment Inventory System
      </h3>
      <p className="text-slate-500 mb-6">
        Use the search filters above to find specific equipment, or click search
        to view all available equipment in your inventory.
      </p>
      {/* <button
        onClick={handleSearch}
        className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
      >
        <FaSearch className="mr-2 text-xs" />
        Load Equipment Data
      </button> */}
    </div>
  );

  
  return (
    <>
      <div className="min-h-screen bg-slate-50">
        {/* Header Section */}

        {/* <PageBreadcrumb pageTitle="Search Page"></PageBreadcrumb> */}

        {/* Stats Cards */}
        <div className=" px-2 py-2">
          {isloading && filter.page == null ? (
            <LoadingSkeleton ArrayCount={9} />
          ) : mutation.isError && filter.page == null ? (
            <ErrorState
              message={mutation.error.message}
              restText="Reset Filter"
              handleError={() => handleSearch(filter.search!)}
              handleReset={handleReset}
            />
          ) : mutation.isSuccess && products.length == 0 ? (
            <InitialState />
          ) : products.length === 0 && filter.page == null && !isloading ? (
            <EmptyState />
          ) : (
            <div>
              <div className="flex gap-4 bg-white">
                <FilterSearch list_levels={levels} list_stores={stores} />

                {isloading && filter.page != null ? (
                  <LoadingSkeleton ArrayCount={10} />
                ) : (
                  <div>
                    <div>
                      <div className="flex justify-end p-5 items-center gap-1">
                        <p className="px-2">Sort By</p>
                        <Button className="bg-gray-dark rounded-none" size="sm"
                        onClick={()=>{
                            handleFilter({
                              ...filter,
                              order:''
                            })
                          }}
                        >
                          Best Match
                        </Button>
                        <Button
                        variant={"none"}
                          className={` border border-gray-dark  rounded-none  ${filter.order == 'order'?' bg-gray-dark text-white':'bg-white text-gray-dark'}`}
                       
                          size="sm"
                          onClick={()=>{
                            handleFilter({
                              ...filter,
                              order:'order'
                            })
                          }}
                        >
                          Order
                        </Button>
                        <Button
                          className={`border border-gray-dark  rounded-none  ${filter.order == 'date'?' bg-gray-dark text-white':'bg-white text-gray-dark'}`}
                           variant={"none"}
                          size="sm"
                          onClick={()=>{
                            handleFilter({
                              ...filter,
                              order:'date'
                            })
                          }}
                        >
                          Newset \ Oldest
                        </Button>
                      </div>
                      <div className="p-2 flex gap-2 items-center flex-wrap">
                        {filter?.level.map((e, index) => (
                          <div
                            key={index}
                            className="flex items-center bg-white border border-gray-400 text-gray-700 rounded-none px-3 py-1"
                          >
                            <span>{e}</span>
                            <button
                              onClick={() => {
                                let levels = filter.level.filter((le)=>{ if(le != e) return le});
                                handleFilter({
                                ...filter,
                                level: levels,
                                
                                page: null,
                              });
                              }} // دير دالة الحذف هنا
                              className="ml-2 hover:text-red-500"
                            >
                              <CloseIcon className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                         {filter?.status.map((e, index) => (
                          <div
                            key={index}
                            className="flex items-center bg-white border border-gray-400 text-gray-700 rounded-none px-3 py-1"
                          >
                            <span>{e}</span>
                            <button
                              onClick={() => {
                                let status = filter.status.filter((le)=>{ if(le != e) return le});
                                handleFilter({
                                ...filter,
                                status: status,
                                
                                page: null,
                              });
                              }} // دير دالة الحذف هنا
                              className="ml-2 hover:text-red-500"
                            >
                              <CloseIcon className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2 items-start">
                        {products.map((product: Product, index: number) => (
                          <ProductCard key={index} product={product} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* </InfiniteScroll> */}
              </div>
              <Stack spacing={1} className="m-4">
                <Pagination
                  className="justify-center m-4"
                  onChange={(
                    event: React.ChangeEvent<unknown>,
                    value: number
                  ) => {
                    event;
                    set_filter({ ...filter, page: value });
                    // handlegetNextPage(value)
                  }}
                  page={filter.page! ?? 1}
                  count={countData}
                  variant="outlined"
                  shape="rounded"
                />
              </Stack>
            </div>
          )}
        </div>

        <HandleProductAction />
        <HandleBorrowProduct />
      </div>
    </>
  );
});
