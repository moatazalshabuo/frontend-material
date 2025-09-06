import PageMeta from "../../components/common/PageMeta";
import {
  FileDown,
  Info,
  PackageOpen,
  RefreshCcw,
  Search,
  Settings,
  StoreIcon,
} from "lucide-react";
import Button from "../../components/ui/button/Button";
import { EmptyState } from "../../components/feedback/EmptyState";
import { FaHome } from "react-icons/fa";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Product } from "../../Models/product";
import { axiosInstance } from "../../hooks/Axios";
import { ErrorState } from "../../components/feedback/ErrorCompents";
import { getStatusBadge } from "../../utilti/statusBage";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Pagination from "@mui/material/Pagination";
import {
  daysBetweenNowAnd,
  mounthBetweenNowAnd,
} from "../../utilti/formatDate";
import Badge from "../../components/ui/badge/Badge";
import { SideModal } from "../../components/ui/modal/SideModal";
import { Company } from "../../Models/GroupItem";
import { CompanyItemCard } from "../../components/ExpireItemCom/CardStore";
import { BACKEND_URL } from "../../consent/api";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";

export default function ExpiredItem() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Product[]>([]);
  const [filter, setFilter] = useState<{ query: string; page: number | null }>({
    query: "",
    page: null,
  });
  const [active, setActive] = useState<Product | undefined>(undefined);
  const [store, setStore] = useState<Company[]>([]);
  const [storeItems, setStoreItems] = useState<Product[]>([]);
  const [storeActive, setStoreActive] = useState<Company | undefined>(
    undefined
  );
  const query = useQuery({
    queryKey: ["get-items", filter],
    queryFn: async () => {
      const response = await axiosInstance.get("expired-items", {
        params: { ...filter },
      });
      setItems(response.data["results"]);
      // console.log()
      return response;
    },
  });

  const mutateStoresRelated = useMutation({
    mutationKey: ["realted_item", "item_id"],
    mutationFn: (item_id: number) =>
      axiosInstance.get(`stores-realted-item/${item_id}`),
    onSuccess: (response) => {
      setStore(response.data);
    },
  });

  const mutateStoreItem = useMutation({
    mutationKey: ["store_item"],
    mutationFn: (data: { item_id: number; store_id: number }) =>
      axiosInstance(
        "get_item_store_by_level/" + data.item_id + "/" + data.store_id
      ),
    onSuccess: (response) => {
      setStoreItems(response.data);
    },
  });
  return (
    <div>
      <PageMeta
        title="Expired Item"
        description="This is React.js Badges Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Expired Item" />

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search Expired Item ..."
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            value={""}
            onChange={(e) => {
              console.log(e);
            }}
          />
        </div>
      </div>
      {/* Filters Section */}
      <div className="my-1 flex justify-end gap-1">
        <Button className="py-0" variant="outline" size="sm">
          Extract <FileDown></FileDown>
        </Button>
        <Button className="bg-amber-400 py-0" size="sm">
          Reset <RefreshCcw></RefreshCcw>
        </Button>
      </div>
      <ComponentCard title="Expired Item">
        <div className="max-w-full overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-100 dark:border-white/[0.05]">
              <tr>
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
                  Expire Date
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Status
                </th>
                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Purchase Date
                </th>

                <th className="px-5 py-3 font-medium text-gray-500 text-left text-xs dark:text-gray-400">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {query.isLoading ? (
                // الحالة: جاري التحميل
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-gray-500"
                  >
                    <CircularProgress className="fide-in" />
                  </td>
                </tr>
              ) : query.isError ? (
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
              ) : query.isSuccess && items.length > 0 ? (
                // الحالة: نجاح ويوجد بيانات
                <>
                  {items.map((item) => (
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
                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400 flex items-center gap-2">
                        {new Date(item.expire_date).toLocaleDateString()}
                        <div>
                          <Badge color="success">
                            Days : {daysBetweenNowAnd(item.expire_date)}
                          </Badge>
                          <br />
                          <Badge color="primary">
                            mounth : {mounthBetweenNowAnd(item.expire_date)}
                          </Badge>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-left">
                        {getStatusBadge(item.status)}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400">
                        {new Date(item.purchase_date).toLocaleDateString()}
                      </td>

                      <td className="px-4 py-3 text-gray-500 text-sm dark:text-gray-400 ">
                        <button
                          onClick={() => {
                            setActive(item);
                            mutateStoresRelated.mutate(item.id);
                            setOpen(true);
                          }}
                          className="border text-gray-dark p-1  flex gap-1 items-center"
                        >
                          Info<Info size={13}></Info>
                        </button>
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
      </ComponentCard>
      <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
        {/* Showing {itemsData.length} of {totalItems} items */}
        <br />
        {query.data?.data ? (
          <Stack spacing={1} className="m-4">
            <Pagination
              className="justify-center m-4  mx-auto"
              onChange={(_: React.ChangeEvent<unknown>, value: number) => {
                setFilter({ ...filter, page: value });
                query.refetch();
                // console.log(value)
                // handlegetNextPage(value)
              }}
              page={filter.page! ?? 1}
              count={query.data?.data["last_page"]}
              variant="outlined"
              shape="rounded"
            />
          </Stack>
        ) : (
          <></>
        )}
      </div>
      <SideModal
        isOpen={open}
        onClose={() => setOpen(false)}
        variant="side"
        side="right"
        width="28rem"
      >
        <div className="h-full flex flex-col">
          {/* Header Section */}
          <div className="bg-white shadow-sm border-b border-gray-200 px-2 py-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">Stores</h2>
              <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                Results: 0
              </div>
            </div>
          </div>

          {/* Stores Section */}
          <div className="flex-1 px-2 py-4 overflow-hidden">
            <div className="h-2/5 mb-6">
              {mutateStoresRelated.isPending ? (
                <div className="flex items-center justify-center h-32">
                  <CircularProgress size="md" />
                </div>
              ) : mutateStoresRelated.isError ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <ErrorState
                    message={""}
                    restText={""}
                    handleReset={function (): void | null {
                      throw new Error("Function not implemented.");
                    }}
                    handleError={function (): void {
                      throw new Error("Function not implemented.");
                    }}
                  />
                </div>
              ) : mutateStoresRelated.isSuccess &&
                mutateStoresRelated.data.data.length == 0 ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                  <EmptyState
                    icon={
                      <PackageOpen
                        size={32}
                        className="text-yellow-500 mx-auto mb-2"
                      />
                    }
                    message={"No stores available"}
                    children={undefined}
                  />
                </div>
              ) : mutateStoresRelated.isSuccess &&
                mutateStoresRelated.data.data.length > 0 ? (
                <div className="space-y-2 h-full overflow-y-auto">
                  <div className="grid grid-cols-1 gap-3">
                    {store.map((val) => (
                      <div
                        key={val.id}
                        className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
                      >
                        <CompanyItemCard
                          stat={{
                            id: val.id,
                            name: val.name,
                            count: val.matching_items,
                            avatarUrl: `${BACKEND_URL}${val.image}`,
                          }}
                          active={
                            storeActive != undefined && storeActive.id == val.id
                          }
                          onClick={() => {
                            if (active != undefined)
                              mutateStoreItem.mutate({
                                item_id: active?.id,
                                store_id: val.id,
                              });
                            setStoreActive(val);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {store.map((val) => (
                    <div
                      key={val.id}
                      className="bg-white rounded-lg shadow-sm border border-gray-100"
                    >
                      <CompanyItemCard
                        stat={{
                          id: val.id,
                          name: val.name,
                          count: val.matching_items,
                          avatarUrl: `${BACKEND_URL}${val.image}`,
                        }}
                        active={false}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Items Section Header */}
            <div className="border-t border-gray-200 pt-4 mb-4">
              <h3 className="text-md font-semibold text-gray-900 flex items-center">
                <Settings className="w-4 h-4 mr-2 text-gray-600" />
                Items
              </h3>
            </div>

            {/* Items Section */}
            <div className="h-2/5 bg-white rounded-lg shadow-sm border border-gray-200">
              {mutateStoreItem.isPending ? (
                <div className="flex items-center justify-center h-full">
                  <CircularProgress size="md" />
                </div>
              ) : mutateStoreItem.isError ? (
                <div className="p-4">
                  <ErrorState
                    message={""}
                    restText={""}
                    handleReset={function (): void | null {
                      throw new Error("Function not implemented.");
                    }}
                    handleError={function (): void {
                      throw new Error("Function not implemented.");
                    }}
                  />
                </div>
              ) : mutateStoreItem.isSuccess &&
                mutateStoreItem.data.data.length == 0 ? (
                <div className="flex items-center justify-center h-full p-6">
                  <EmptyState
                    icon={
                      <PackageOpen
                        size={32}
                        className="text-yellow-500 mx-auto mb-2"
                      />
                    }
                    message={"No items found"}
                    children={undefined}
                  />
                </div>
              ) : mutateStoreItem.isSuccess &&
                mutateStoreItem.data.data.length > 0 ? (
                <div className="h-full overflow-y-auto">
                  <List
                    sx={{
                      width: "100%",
                      bgcolor: "background.paper",
                    }}
                  >
                    {storeItems.map((val, index) => (
                      <ListItem
                        key={index}
                        className="hover:bg-gray-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0"
                        sx={{ py: 2 }}
                      >
                        <ListItemAvatar>
                          <Avatar className="bg-blue-100">
                            <Settings className="text-blue-600" />
                          </Avatar>
                        </ListItemAvatar>
                        <div className="w-full flex justify-between items-start">
                          <div className="flex-1 mr-3">
                            <span className="block font-semibold text-gray-900 text-sm mb-1">
                              {val.name}
                            </span>
                            <span className="block text-gray-500 text-xs mb-2">
                              Manufacturing Year: {val.manufacture_year}
                            </span>
                            <div className="text-xs space-y-1">
                              <div className="font-medium text-gray-700">
                                {val.level1}
                              </div>
                              <div className="text-gray-500">
                                {val.level2} › {val.level3}
                              </div>
                            </div>
                          </div>
                          <div className="text-right flex flex-col items-end space-y-2">
                            <Badge color="success">{val.quantity}</Badge>
                            <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                              {new Date(val.expire_date).toLocaleDateString(
                                "en-US"
                              )}
                            </span>
                          </div>
                        </div>
                      </ListItem>
                    ))}
                  </List>
                </div>
              ) : (
                <div className="h-full"></div>
              )}
            </div>
          </div>
        </div>
      </SideModal>
    </div>
  );
}
