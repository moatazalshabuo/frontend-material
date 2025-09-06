import { useEffect, useState } from "react";
import {
  StoreIcon,
  Wallet,
  Share,
  RefreshCw,
  Eye,
  Check,
  ExternalLink,
} from "lucide-react";
import { useMutation,  useQuery } from "@tanstack/react-query";
import Stack from "@mui/material/Stack";
import Pagination from "@mui/material/Pagination";
import Button from "../../components/ui/button/Button";
import { EmptyState } from "../../components/feedback/EmptyState";
import { FaHome } from "react-icons/fa";
import CircularProgress from "@mui/material/CircularProgress";
import { ErrorState } from "../../components/feedback/ErrorCompents";
import "../../style/animations.css";
import PageHead from "../../components/ui/pageHead/pageHead";
import { axiosInstance } from "../../hooks/Axios";
import { RequestType } from "../../Models/RequetType";
import { CloseIcon } from "../../icons";
import { BACKEND_URL } from "../../consent/api";
import Label from "../../components/form/Label";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { StoreType } from "../../Models/Store";
import { colors } from "../../utilti/colors";
import { useNavigate, useParams } from "react-router";
import { getStatusBadgeRequest } from "../../utilti/status";

interface filterType {
  from_store: string | undefined;
  to_store: string | undefined;
  page: number | null;
  status: string | undefined; // NEW
  type_request: string | undefined; // NEW
}

export default function StoreRequests() {
  const [itemsData, setItemsData] = useState<RequestType[]>([]);
  const [lastPage, setLastPages] = useState<number | undefined>(undefined);
  const [isLoading, setIsloading] = useState(false);
  const parms = useParams();
  const [stores, setStores] = useState<StoreType[]>([]);
  const [store, setStroe] = useState<StoreType>();
  const [filter, setfilter] = useState<filterType>({
    from_store: parms["id"],
    to_store: "",
    page: null,
    status: "pending", // NEW
    type_request: undefined, // NEW
  });


  // @ts-ignore
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const nav = useNavigate();
  // query
  // @ts-ignore
  const store_query = useQuery({
    queryKey: ["store"],
    queryFn: async () => {
      const response = await axiosInstance.get(
        "meta-store-data/" + parms["id"]
      );
      if (response.status == 200) {
        setStroe(response.data);
      }
      return response;
    },
  });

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
      setStores(response.data["stores"]);
    },
  });

  useEffect(() => {
    mutate.mutate(filter);
  }, []);

  useEffect(() => {
    if (filter.page != undefined) mutate.mutate(filter);
  }, [filter.page]);

  useEffect(() => {
    console.log(stores);
  }, [stores]);
  return (
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <PageHead title="Requests Management"
        detils="Manage your inventory and track store performance">
       
      </PageHead>

      {/* Metrics Cards */}

      {/* Filters Section */}
      <div className="flex justify-between">
        {store && (
          <div>
            <div className="flex items-center">
              <img
                src={BACKEND_URL + store?.image}
                className="w-15 h-15 rounded-2xl"
              />
              <h5 className="text-xl font-bold text-gray-900 ">
                {store?.name || "Store Name"} Requests
              </h5>
            </div>
            <div
              className="h-1 w-3/4 m-1 mx-auto"
              style={{ backgroundColor: colors.primaryColor }}
            ></div>
          </div>
        )}

        <div >
          <Button
            variant="none"
            className="text-white m-1"
            // className=""
            style={{ backgroundColor: colors.primaryColor }}
            size="sm"
            aria-label="Reload"
          >
            <ExternalLink className="w-4" />
          </Button>
          <Button
            variant="none"
            className="text-white m-1"
            // className=""
            style={{ backgroundColor: colors.secondaryColor }}
            size="sm"
            aria-label="Reload"
          >
            <RefreshCw className="w-4" />
          </Button>
        </div>
      </div>

      {/* Items Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="flex gap-2 p-2 justify-end">
          <div className="text-center">
            {/* {changeStatus.isPending ? (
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
                )} */}
          </div>

          <div>
            <Label>From Store</Label>
            <Select
              defaultValue=""
              size="small"
              displayEmpty
              onChange={(e) => {
                setfilter({ ...filter, to_store: e.target.value });
              }}
              className="min-w-[140px] bg-white dark:bg-slate-800 text-sm"
            >
              <MenuItem value="">All</MenuItem>
              {stores.map((e) => (
                <MenuItem value={`${e.id}`}>{e.name}</MenuItem>
              ))}
            </Select>
          </div>
          <div>
            <Label>Type Requests</Label>
            <Select
              defaultValue=""
              size="small"
              displayEmpty
              onChange={(e) => {
                setfilter({ ...filter, type_request: e.target.value });
              }}
              className="min-w-[140px] bg-white dark:bg-slate-800 text-sm"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="buy">For Buy</MenuItem>
              <MenuItem value="borrow">For Borrowing</MenuItem>
            </Select>
          </div>
          <div>
            <Label>Status</Label>
            <Select
              defaultValue="pending"
              size="small"
              displayEmpty
              onChange={(e) => {
                setfilter({ ...filter, status: e.target.value });
              }}
              className="min-w-[140px] bg-white dark:bg-slate-800 text-sm"
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="pending" selected>
                Pending
              </MenuItem>
              <MenuItem value="approved">Approved</MenuItem>
              <MenuItem value="rejected">Rejected</MenuItem>
              <MenuItem value="in_progress">In Progress</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </Select>
          </div>
          <Button
            variant="success"
            onClick={() => {
              mutate.mutate(filter);
            }}
            size="sm"
            className="mt-5"
            // disabled={selectedItems.length == 0}
          >
            Apply
          </Button>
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
                  Request by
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
                    colSpan={9}
                    className="py-10 text-center text-sm text-gray-500"
                  >
                    <CircularProgress className="fide-in" />
                  </td>
                </tr>
              ) : mutate.isError ? (
                // الحالة: حدث خطأ
                <tr>
                  <td
                    colSpan={9}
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
                        <img
                          src={BACKEND_URL + req.item.store?.image}
                          height={30}
                          width={30}
                          className="inline m-2"
                        />
                        {req.item.store?.name}
                      </td>

                      {/* Type */}
                      <td className="px-4 py-3 text-gray-500 text-left text-sm dark:text-gray-400 capitalize">
                        <img
                          src={BACKEND_URL + req.store.image}
                          height={30}
                          width={30}
                          className="inline m-2"
                        />
                        {req.store.name}
                      </td>

                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400">
                        {req.type_request == "buy" ? (
                          <Wallet className="w-4 h-4 text-green-600"></Wallet>
                        ) : (
                          <Share className="w-4 h-4 text-blue-600" />
                        )}
                        {req.type_request ?? "N/A"}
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
                          className="m-1 p-1 text-sm text-indigo-400 hover:underline  border rounded-sm border-indigo-600"
                          onClick={() => {
                            nav("/request/" + req.id);
                          }}
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button className="m-1 p-1 text-sm text-green-600 hover:underline border rounded-sm border-green-600">
                          <Check className="h-5 w-5" />
                        </button>
                        <button className="m-1 p-1 text-sm text-red-600 hover:underline  border rounded-sm border-red-600">
                          <CloseIcon className="h-5 w-5" />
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
            onChange={(event: React.ChangeEvent<unknown>, value: number) => {
              event;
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
