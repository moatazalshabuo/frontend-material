import { useEffect, useState } from "react";
import {
  Package,
  Store,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Search,
  ChevronDown,
  StoreIcon,
  RefreshCw,
  CheckCircle,
} from "lucide-react";
import { Product } from "../../Models/product";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API_BASE_URL } from "../../consent/api";
import { useParams } from "react-router";
import Stack from "@mui/material/Stack";
import Pagination from "@mui/material/Pagination";
import DatePicker from "../../components/form/date-picker";
import Button from "../../components/ui/button/Button";
import { EmptyState } from "../../components/feedback/EmptyState";
import { FaHome } from "react-icons/fa";
import CircularProgress from "@mui/material/CircularProgress";
import { ErrorState } from "../../components/feedback/ErrorCompents";
import "../../style/animations.css";
import PageHead from "../../components/ui/pageHead/pageHead";
import CreateAdminStore from "../../components/Store/CreateAdminStore";
import { StoreType } from "../../Models/Store";
import Badge from "../../components/ui/badge/Badge";
import { useAuth } from "../../context/AuthContext";
import { colors } from "../../utilti/colors";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { getStatusBadge } from "../../utilti/statusBage";

interface filterType {
  search: string | "";
  start: Date | undefined;
  end: Date | undefined;
  page: number | null;
}
export default function StorePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [kpis, setKpis] = useState<{
    store: StoreType;
    count_item: number | 0;
    zero_items: number | 0;
    newsetItem: string | null;
    oldestItem: string | null;
  }>();
  const [itemsData, setItemsData] = useState<Product[]>([]);
  const [lastPage, setLastPages] = useState<number | undefined>(undefined);
  const [isLoading, setIsloading] = useState(false);
  const params = useParams();
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [selectState, setSelectState] = useState<string>("none");
  const [visible, setVisible] = useState<boolean>(false);
  const [isAllSelected, setisAllSelected] = useState<boolean>(false);
  // Filter items based on search and filters
  const [filter, setfilter] = useState<filterType>({
    search: "",
    start: undefined,
    end: undefined,
    page: null,
  });

  // context
  const Auth = useAuth();

  // query
  const mutate = useMutation({
    mutationKey: ["fetch_item"],
    mutationFn: async (filter: filterType) => {
      const response = await axios.get(
        `${API_BASE_URL}/store/${params["id"]}`,
        { params: filter }
      );
      return response;
    },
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

  const changeStatus = useMutation({
    mutationKey: ["change_status"],
    mutationFn: (data: { state_type: string; ids: number[] }) =>
      axios.post(`${API_BASE_URL}/change-item-state/${data.state_type}`, {
        ids: data.ids,
      }),
    onSettled: () => {
      setVisible(true);
      setTimeout(() => {
        setVisible(false);
        mutate.mutate(filter);
      }, 1000);
    },
  });
  // Calculate metrics
  const totalItems = 0;
  const activeItems = 0;

 

  //@ts-ignore
  const kpi_query = useQuery({
    queryKey: ["kpis"],
    queryFn: () => {
      var data = {};
      axios
        .get(`${API_BASE_URL}/store/${params["id"]}/kpis`)
        .then((response) => {
          const oldestItem = response.data?.oldestItem
            ? new Date(response.data.oldestItem).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : "N/A";

          const newestItem = response.data?.newsetItem
            ? new Date(response.data.newsetItem).toLocaleString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",

                hour12: true,
              })
            : "N/A";
          setKpis({
            ...response.data,
            oldestItem: oldestItem,
            newsetItem: newestItem,
          });
          console.log(response.data);
          data = response;
        });

      return data;
    },
  });

  const handleCheckboxChange = (itemId: number) => {
    setSelectedItems(
      (prev) =>
        prev.includes(itemId)
          ? prev.filter((id) => id !== itemId) // إزالة العنصر لو كان موجود
          : [...prev, itemId] // إضافة العنصر
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === itemsData.length) {
      setSelectedItems([]);
      setisAllSelected(false);
    } else {
      setSelectedItems(itemsData.map((item) => item.id));
      setisAllSelected(true);
    }
  };

  const handelChangeStatus = () => {
    changeStatus.mutate({ ids: selectedItems, state_type: selectState });
    // console.log(selectedItems,selectState)
  };

  // const isAllSelected =
  //   itemsData.length > 0 && selectedItems.length === itemsData.length;

  useEffect(() => {
    mutate.mutate(filter);
  }, []);

  useEffect(() => {
    if (filter.page != undefined) mutate.mutate(filter);
  }, [filter.page]);

  useEffect(() => {
    if (selectedItems.length === itemsData.length && itemsData.length != 0) {
      setisAllSelected(true);
    } else {
      setisAllSelected(false);
    }
  }, [selectedItems]);
  return (
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <PageHead
        title={`${kpis?.store.name.toUpperCase()}`}
        detils="Manage your inventory and track store performance"
      >
        {Auth?.userProfile?.role == "SuperAdmin" ? (
          kpis?.store ? (
            <CreateAdminStore store={kpis?.store!}></CreateAdminStore>
          ) : (
            <></>
          )
        ) : (
          <></>
        )}
      </PageHead>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
        {/* Total Items */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <Package className="text-gray-800 size-6 dark:text-white/90" />
          </div>
          <div className="flex items-end justify-between mt-5">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Total Items
              </span>
              <h4 className="mt-2 font-bold text-gray-800 text-2xl dark:text-white/90">
                {kpis?.count_item}
              </h4>
            </div>
            <Badge color="info">
              <TrendingUp className="w-3 h-3" />
              {activeItems}/{totalItems}
            </Badge>
          </div>
        </div>

        {/* Total Quantity */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <Store className="text-gray-800 size-6 dark:text-white/90" />
          </div>
          <div className="flex items-end justify-between mt-5">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Count Admin
              </span>
              <h4 className="mt-2 font-bold text-gray-800 text-2xl dark:text-white/90">
                {kpis?.zero_items}
              </h4>
            </div>
            <Badge color="success">Today 0</Badge>
          </div>
        </div>

        {/* Active Items */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <TrendingUp className="text-gray-800 size-6 dark:text-white/90" />
          </div>
          <div className="flex items-end justify-between mt-5">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Newest Item Date
              </span>
              <h4 className="mt-2 font-bold text-gray-800 text-2xl dark:text-white/90">
                {kpis?.newsetItem}
              </h4>
            </div>
            <Badge color="success">
              <TrendingUp className="w-3 h-3" />
              {((activeItems / totalItems) * 100).toFixed(0)}%
            </Badge>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <AlertCircle className="text-gray-800 size-6 dark:text-white/90" />
          </div>
          <div className="flex items-end justify-between mt-5">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Oldest Item Date
              </span>
              <h4 className="mt-2 font-bold text-gray-800 text-2xl dark:text-white/90">
                {kpis?.oldestItem}
              </h4>
            </div>
            <Badge color="warning">
              <TrendingDown className="w-3 h-3" />
              Alert
            </Badge>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-white/[0.03] rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search items..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <DatePicker
              onChange={(e) => {
                setfilter({ ...filter, start: e[0] });
              }}
              id={"start"}
            ></DatePicker>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>

          {/* Store Filter */}
          <div className="relative">
            <DatePicker
              onChange={(e) => {
                setfilter({ ...filter, end: e[0] });
              }}
              id={"end"}
            ></DatePicker>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>
          <div className="relative">
            <Button
              onClick={() => {
                setfilter({ ...filter, page: null });
                mutate.mutate({ ...filter, search: searchTerm, page: null });
              }}
            >
              search
            </Button>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        {Auth?.userProfile?.role == "StoreAdmin" ? (
          <div className="flex justify-between m-3 gap-2 items-center">
            <div>
              <div className="flex justify-between items-center px-4 py-2">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Selected items:{" "}
                  <span className="font-semibold">{selectedItems.length}</span>
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <div className="text-center">
                {changeStatus.isPending ? (
                  <CircularProgress
                    size={20}
                    className="mt-2"
                  ></CircularProgress>
                ) : visible ? (
                  <div className="fade-in text-green-700 flex gap-2">
                    done
                    <CheckCircle></CheckCircle>
                  </div>
                ) : (
                  <></>
                )}
              </div>
              <Select
                defaultValue="none"
                size="small"
                displayEmpty
                onChange={(e) => setSelectState(e.target.value)}
                className="min-w-[140px] bg-white dark:bg-slate-800 text-sm"
              >
                <MenuItem value="none">None</MenuItem>
                <MenuItem value="sale">For Sale</MenuItem>
                <MenuItem value="borrow">For Borrowing</MenuItem>
              </Select>

              <Button
                variant="info"
                onClick={handelChangeStatus}
                size="sm"
                disabled={selectedItems.length == 0}
              >
                Change Status
              </Button>

              <Button
                variant="none"
                className="text-white"
                style={{ backgroundColor: colors.warningColor }}
                size="sm"
                aria-label="Reload"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          <></>
        )}
        <div className="max-w-full overflow-x-auto">
          <table className="w-full">
            {/* Table Header */}
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
                {Auth?.userProfile?.role == "StoreAdmin" ? (
                  <th>
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={handleSelectAll}
                    />
                  </th>
                ) : (
                  <></>
                )}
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
              </tr>
            </thead>

            {/* Table Body */}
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
              ) : mutate.isError ? (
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
              ) : mutate.isSuccess && itemsData.length > 0 ? (
                // الحالة: نجاح ويوجد بيانات
                <>
                  {itemsData.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 dark:hover:bg-white/[0.02] fide-in"
                    >
                      {Auth?.userProfile?.role == "StoreAdmin" ? (
                        <td className="px-5 py-4">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={() => handleCheckboxChange(item.id)}
                          />
                        </td>
                      ) : (
                        <></>
                      )}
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
      </div>

      {/* Results Summary */}
      <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
        {/* Showing {itemsData.length} of {totalItems} items */}
        <br />
        <Stack spacing={1} className="m-4">
          <Pagination
            className="justify-center m-4  mx-auto"
            onChange={(_: React.ChangeEvent<unknown>, value: number) => {
              setfilter({ ...filter, page: value });
              mutate.mutate({ ...filter, page: value });
              // console.log(value)
              // handlegetNextPage(value)
            }}
            page={filter.page! ?? 1}
            count={lastPage}
            variant="outlined"
            shape="rounded"
          />
        </Stack>
      </div>
    </div>
  );
}
