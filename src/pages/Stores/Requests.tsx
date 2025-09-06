import { useEffect, useState } from "react";
import {
  Package,
  Store,
  TrendingUp,
  Search,
  ChevronDown,
  StoreIcon,
  Filter
} from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import Stack from "@mui/material/Stack";
import Pagination from "@mui/material/Pagination";
import Button from "../../components/ui/button/Button";
import { EmptyState } from "../../components/feedback/EmptyState";
import { FaHome } from "react-icons/fa";
import CircularProgress from "@mui/material/CircularProgress";
import { ErrorState } from "../../components/feedback/ErrorCompents";
import "../../style/animations.css";
import PageHead from "../../components/ui/pageHead/pageHead";
import Badge from "../../components/ui/badge/Badge";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { axiosInstance } from "../../hooks/Axios";
import { RequestType } from "../../Models/RequetType";
import { CloseIcon } from "../../icons";
import { getStatusBadgeRequest } from "../../utilti/status";

interface filterType {
  search: string | undefined;
  page: number | null;
  status: string | undefined; // NEW
  type_request: string | undefined; // NEW
}
interface RequestKPIs {
  total_requests: number;
  total_borrow_requests: number;
  total_buy_requests: number;
  pending_requests: number;
  pending_borrow: number;
  pending_buy: number;
}
export default function Requests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [kpis, setKpis] = useState<RequestKPIs>();
  const [itemsData, setItemsData] = useState<RequestType[]>([]);
  const [lastPage, setLastPages] = useState<number | undefined>(undefined);
  const [isLoading, setIsloading] = useState(false);
  //   const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [visible, setVisible] = useState<boolean>(false);
  const [filter, setfilter] = useState<filterType>({
    search: undefined,
    page: null,
    status: undefined, // NEW
    type_request: undefined, // NEW
  });
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // query
  const mutate = useMutation({
    mutationKey: ["fetch_item"],
    mutationFn: async (filter: filterType) => {
      const response = await axiosInstance.get(`/requests`, { params: filter });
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

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await axiosInstance.delete(`/requests/${id}/delete`);
    },
    onSuccess: () => {
      // بعد الحذف، نحدث البيانات
      mutate.mutate(filter);
    },
  });
  //@ts-ignore
  const kpi_query = useQuery({
    queryKey: ["kpis"],
    queryFn: () => {
      var data = {};
      axiosInstance.get(`/requests/kpis`).then((response) => {
        setKpis(response.data);
        return response.data;
      });

      return data;
    },
  });

  // const isAllSelected =
  //   itemsData.length > 0 && selectedItems.length === itemsData.length;

  useEffect(() => {
    mutate.mutate(filter);
  }, []);

  useEffect(() => {
    if (filter.page != undefined) mutate.mutate(filter);
  }, [filter.page]);

  return (
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <PageHead
        title="Requests Management"
        detils="Manage your inventory and track store performance"
      ></PageHead>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
        {/* Total Requests */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <Package className="text-gray-800 size-6 dark:text-white/90" />
          </div>
          <div className="flex items-end justify-between mt-5">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Total Requests
              </span>
              <h4 className="mt-2 font-bold text-gray-800 text-2xl dark:text-white/90">
                {kpis?.total_requests ?? "—"}
              </h4>
            </div>
            <Badge color="info">
              <TrendingUp className="w-3 h-3" />
              pending {kpis?.pending_requests ?? 0}
            </Badge>
          </div>
        </div>

        {/* Total Borrow Requests */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <Store className="text-gray-800 size-6 dark:text-white/90" />
          </div>
          <div className="flex items-end justify-between mt-5">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Total Borrow Requests
              </span>
              <h4 className="mt-2 font-bold text-gray-800 text-2xl dark:text-white/90">
                {kpis?.total_borrow_requests ?? "—"}
              </h4>
            </div>
            <Badge color="success">pending {kpis?.pending_borrow ?? 0}</Badge>
          </div>
        </div>

        {/* Total Buy Requests */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <TrendingUp className="text-gray-800 size-6 dark:text-white/90" />
          </div>
          <div className="flex items-end justify-between mt-5">
            <div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Total Buy Requests
              </span>
              <h4 className="mt-2 font-bold text-gray-800 text-2xl dark:text-white/90">
                {kpis?.total_buy_requests ?? "—"}
              </h4>
            </div>
            <Badge color="success">pending {kpis?.pending_buy ?? 0}</Badge>
          </div>
        </div>

        {/* Low Stock Alert */}
        {/* <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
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
        </div> */}
      </div>

      {/* Filters Section */}

      {/* Items Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="flex flex-col lg:flex-row gap-4 p-2">
          {/* Search */}

          <div className="flex-1 flex flex-col lg:flex-row gap-4 p-2 fade-in">
            {visible && (
              <>
                <div className="flex-1/2">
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
                <div className="flex-1/4">
                  <Select
                    className="w-full"
                    value={filter.type_request}
                    onChange={(e) =>
                      setfilter({ ...filter, type_request: e.target.value })
                    }
                    displayEmpty
                  >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="buy">Buy</MenuItem>
                    <MenuItem value="borrow">Borrow</MenuItem>
                  </Select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>

                {/* Store Filter */}
                <div className="flex-1/4">
                  <Select
                    className="w-full"
                    value={filter.status}
                    onChange={(e) =>
                      setfilter({ ...filter, status: e.target.value })
                    }
                    displayEmpty
                  >
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="approved">Approved</MenuItem>
                    <MenuItem value="rejected">Rejected</MenuItem>
                    <MenuItem value="in_progress">In Progress</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                    <MenuItem value="cancelled">Cancelled</MenuItem>
                  </Select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                </div>
                <div className="relative">
                  <Button
                    onClick={() => {
                      setfilter({ ...filter, page: null });
                      mutate.mutate({
                        ...filter,
                        search: searchTerm,
                        page: null,
                      });
                    }}
                  >
                    search
                  </Button>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <Button
              size="sm"
              variant={visible ? "info" : "outline"}
              className="mt-3"
              onClick={() => {
                setVisible(!visible);
              }}
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="max-w-full overflow-x-auto">
          <table className="w-full">
            {/* Table Header */}
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Item
                </th>

                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Store
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Type
                </th>

                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Quantity
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Status
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Created by
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Borrow Date
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Return Date
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Action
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
                    colSpan={8}
                    className="p-10 text-center text-red-500 text-sm"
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
                  {itemsData.map((req) => (
                    <tr
                      key={req.id}
                      className="hover:bg-gray-50 dark:hover:bg-white/[0.02] fide-in"
                    >
                      {/* Item */}
                      <td className="px-5 py-4 text-left">
                        <div>
                          <span className="block font-medium text-gray-800 text-sm dark:text-white/90">
                            {req.item?.name}
                          </span>
                          <span className="block text-gray-500 text-xs dark:text-gray-400">
                            Year: {req.item?.manufacture_year}
                          </span>
                        </div>
                      </td>

                      {/* Store */}
                      <td className="px-4 py-3 text-gray-500 text-left text-sm dark:text-gray-400">
                        {req.item.store?.name}
                      </td>

                      {/* Type */}
                      <td className="px-4 py-3 text-gray-500 text-left text-sm dark:text-gray-400 capitalize">
                        {req.type_request}
                      </td>

                      {/* Quantity */}
                      <td className="px-4 py-3 text-left">
                        <span
                          className={`font-medium ${
                            req.quantity < 10
                              ? "text-red-600 dark:text-red-400"
                              : "text-gray-800 dark:text-white/90"
                          }`}
                        >
                          {req.quantity}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3 text-left">
                        {getStatusBadgeRequest(req.status)}
                      </td>

                      {/* Created By */}
                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400">
                        {req.created_by?.username ?? "N/A"}
                      </td>

                      {/* Borrow Date */}
                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400">
                        {req.borrow_date
                          ? new Date(req.borrow_date).toLocaleDateString()
                          : "—"}
                      </td>

                      {/* Return Date */}
                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400">
                        {req.return_date
                          ? new Date(req.return_date).toLocaleDateString()
                          : "—"}
                      </td>

                      {/* Action */}
                      <td className="px-4 py-3 text-left">
                        <button
                          className="text-sm text-red-600 hover:underline"
                          onClick={() => {
                            setSelectedId(req.id);
                            setOpenDelete(true);
                          }}
                        >
                          <CloseIcon />
                        </button>
                      </td>
                    </tr>
                  ))}
                </>
              ) : (
                // الحالة: لا توجد بيانات بعد نجاح الطلب
                <tr>
                  <td colSpan={9} className="py-10 text-center">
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
      {openDelete && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40  flex items-center justify-center z-999999"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Are you sure?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              This will permanently delete the request.
            </p>

            <div className="mt-4 flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
                onClick={() => setOpenDelete(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                onClick={() => {
                  if (selectedId) {
                    deleteMutation.mutate(selectedId);
                    setOpenDelete(false);
                  }
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
