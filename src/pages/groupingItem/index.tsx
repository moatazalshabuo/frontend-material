import { useEffect, useState } from "react";
import { Search, StoreIcon, Eye } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

import { EmptyState } from "../../components/feedback/EmptyState";
import { FaHome } from "react-icons/fa";
import CircularProgress from "@mui/material/CircularProgress";
import { ErrorState } from "../../components/feedback/ErrorCompents";
import "../../style/animations.css";
import PageHead from "../../components/ui/pageHead/pageHead";

import { axiosInstance } from "../../hooks/Axios";

import { BACKEND_URL } from "../../consent/api";
import ComponentCard from "../../components/common/ComponentCard";
import CustomModal from "../../components/Diolgs/DiolgsComponent";
import { Product } from "../../Models/product";

interface filterType {
  search: string | undefined;
  page: number | null;
  status: string | undefined;
  type_request: string | undefined;
}

interface DuplicatedGroup {
  levels: string[];
  companies: {
    id: number;
    name: string;
    image: string;
    matching_items: number;
  }[];
  count: number;
}
function extractText(lis: string[]) {
  var text = "";
  lis.map((e, index) => {
    text += index != 0 ? " → " + e : e;
  });
  return text;
}
export default function DuplicatedLevels() {
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsData, setItemsData] = useState<DuplicatedGroup[]>([]);
  const [lastPage, setLastPages] = useState<number | undefined>(undefined);
  const [isLoading, setIsloading] = useState(false);
  const [filteredData, setFilteredData] = useState<DuplicatedGroup[]>([]);

  const [activeItem, setActiveItem] = useState<number | null>(null);

  // query
  const mutate = useMutation({
    mutationKey: ["fetch_duplicated_levels"],
    mutationFn: async () => {
      const response = await axiosInstance.get(`/get-group`);
      return response;
    },
    onMutate: () => {
      setIsloading(true);
    },
    onSettled: () => {
      setTimeout(() => setIsloading(false), 500);
    },
    onSuccess: (response) => {
      setItemsData(response.data);
      setFilteredData(response.data);
      setLastPages(1); // Since we have all data at once
    },
  });

  useEffect(() => {
    mutate.mutate();
  }, []);
  useEffect(() => {
    const filtered = itemsData.filter(
      (group) =>
        group.levels.some((level) =>
          level.toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        group.companies.some((company) =>
          company.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );
    setFilteredData(filtered);
  }, [searchTerm, itemsData]);

  // get Levels Items
  const [openModel, setopenModel] = useState<boolean>(false);
  const [isLoadingItem,setIsloadingItem] = useState<boolean>(false)
  const [items,setItems] = useState<Product[]>([])
  const getItems = useMutation({
    mutationKey: ["get-items"],
    mutationFn: (category: {}) =>
      axiosInstance.get("get-items-level", { params: category }),
   
     onMutate: () => {
      setIsloading(true);
    },
    onSettled: () => {
      // تأخير إخفاء الـ loading لمدة 500ms
      setTimeout(() => {
        setIsloading(false);
      }, 500);
    },
    onSuccess: (response) => {
      setItemsData(response.data["results"]);
      setLastPages(response.data["last_page"]);
    },
  });
  return (
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <PageHead
        title="Duplicated Levels"
        detils="View companies sharing the same item levels"
      ></PageHead>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search levels or companies..."
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
          />
        </div>
      </div>
      {/* Filters Section */}
      <ComponentCard title="Grouping Items">
        <div className="max-w-full overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
                <th className="px-5 py-3 font-medium text-gray-500 text-center text-xs dark:text-gray-400">
                  Levels
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-center text-xs dark:text-gray-400">
                  Companies
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-center text-xs dark:text-gray-400">
                  Count
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={3}
                    className="py-10 text-center text-sm text-gray-500"
                  >
                    <CircularProgress className="fide-in" />
                  </td>
                </tr>
              ) : mutate.isError ? (
                <tr>
                  <td
                    colSpan={3}
                    className="p-10 text-center text-red-500 text-sm"
                  >
                    <ErrorState
                      message={
                        "Something went wrong please refresh this page or try later"
                      }
                      restText={"Refresh"}
                      handleReset={() => mutate.mutate()}
                      handleError={() => {}}
                    />
                  </td>
                </tr>
              ) : mutate.isSuccess && filteredData.length > 0 ? (
                <>
                  {filteredData.map((group, index) => (
                    <tr
                      key={group.levels.join("-")}
                      onClick={() => {
                        getItems.mutate({ "levels[]": group.levels });
                        setopenModel(true);
                        setActiveItem(index);
                      }}
                      className={`hover:bg-gray-50 dark:hover:bg-white/[0.02] fide-in ${
                        activeItem == index ? "bg-gray-300" : ""
                      }`}
                    >
                      <td className="px-5 py-4 text-center w-1/3">
                        <div className="text-sm">
                          {group.levels.map((level, index) => (
                            <span key={index} className="m-1">
                              {index === 0 ? level : `→ ${level}`}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-5 py-4 w-1/3">
                        <div className="flex flex-wrap gap-2 mb-4 justify-center">
                          {group.companies.map((company, companyIndex) => (
                            <button
                              key={company.id}
                              onClick={() => console.log(company)}
                              className="relative group/avatar transform hover:scale-110 transition-all duration-200"
                              style={{
                                zIndex: group.companies.length - companyIndex,
                                marginLeft: companyIndex > 0 ? "-8px" : "0",
                              }}
                            >
                              <div className="relative">
                                <img
                                  src={BACKEND_URL + company.image}
                                  alt={company.name}
                                  className="w-12 h-12 rounded-full border-3 border-white dark:border-gray-700 shadow-lg group-hover/avatar:border-blue-400 transition-all duration-200 object-cover"
                                />
                              </div>

                              {/* Tooltip */}
                              <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover/avatar:opacity-100 transition-all duration-200 pointer-events-none z-50">
                                <div className="font-semibold">
                                  {company.name}
                                </div>
                                <div className="text-xs text-gray-300">
                                  {company.matching_items} items
                                </div>
                                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-center w-1/3 ">
                        <span className="font-bold text-blue-600">
                          {group.count}
                        </span>
                      </td>
                    </tr>
                  ))}
                </>
              ) : (
                <tr>
                  <td colSpan={3} className="py-10 text-center">
                    <EmptyState
                      border={false}
                      icon={<StoreIcon className="text-blue-400 text-xl" />}
                      message={"There Are No Data Available"}
                    >
                      <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                        <FaHome className="mr-2 text-xs" />
                        Go Home
                      </button>
                    </EmptyState>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </ComponentCard>
      <CustomModal
        titleDiolg={
          activeItem != null
            ? extractText(filteredData[activeItem!].levels)
            : "Something Wrong"
        }
        closed={openModel}
        onClose={() => {
          setActiveItem(null);
          setopenModel(false);
        }}
        size="lg"
        onOpen={() => setopenModel(true)}
      >
        <div className="">
          <table className="w-full">
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                Item Details
              </th>
              <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                Category
              </th>
              <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                Store
              </th>
              <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                Quantity
              </th>
              <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                Status
              </th>
              <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                Purchase Date
              </th>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {isLoading ? (
                // الحالة: جاري التحميل
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-gray-500"
                  >
                    <CircularProgress className="fide-in" />
                  </td>
                </tr>
              ) : getItems.isError ? (
                // الحالة: حدث خطأ
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-red-500 text-sm"
                  >
                    <ErrorState
                      message={
                        "Something went warning please refresh this page or try leter"
                      }
                      restText={"Refresh"}
                      handleReset={function (): void | null {
                        throw new Error("Function not implemented.");
                      }}
                      handleError={function (): void {
                        throw new Error("Function not implemented.");
                      }}
                    ></ErrorState>
                  </td>
                </tr>
              ) : getItems.isSuccess && itemsData.length > 0 ? (
                // الحالة: نجاح ويوجد بيانات
                <>
                  {itemsData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 dark:hover:bg-white/[0.02] fide-in"
                    >
                      
                      <td className="px-5 py-4 text-left">
                        <div>
                          <span className="block font-medium text-gray-800 text-sm dark:text-white/90">
                            {item.name}
                          </span>
                          <span className="block text-gray-500 text-xs dark:text-gray-400">
                            Year: {item.manufacture_year}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-left text-sm dark:text-gray-400">
                        <div className="text-xs">
                          <div>{item.level1}</div>
                          <div className="text-gray-400">
                            {item.level2} › {item.level3}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-left text-sm dark:text-gray-400">
                        {item.store.name}
                      </td>
                      <td className="px-4 py-3 text-left">
                        <span
                          className={`font-medium ${
                            item.quantity < 10
                              ? "text-red-600 dark:text-red-400"
                              : "text-gray-800 dark:text-white/90"
                          }`}
                        >
                          {item.quantity}
                        </span>
                        {item.quantity < 10 && item.quantity > 0 && (
                          <div className="text-xs text-red-500">Low Stock</div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-left">
                        {getStatusBadge(item.status)}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400">
                        {new Date(item.purchase_date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </>
              ) : (
                // الحالة: لا توجد بيانات بعد نجاح الطلب
                <tr>
                  <td colSpan={6} className="py-10 text-center">
                    <EmptyState
                      border={false}
                      icon={<StoreIcon className="text-blue-400 text-xl" />}
                      message={"There Are No Data in the Store"}
                    >
                      <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
                        <FaHome className="mr-2 text-xs" />
                        Go Home
                      </button>
                    </EmptyState>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CustomModal>
    </div>
  );
}
