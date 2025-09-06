import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { ExternalRequest } from "../Models/Store";
import { useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../hooks/Axios";
import { useApp } from "./AppContext";
import { ExternalItem, ExternalItemPayload } from "../Models/RequetType";

interface ERequestProp {
  requests: ExternalRequest[];
  handelopen: (state: boolean) => void;
  handeladdRequest: (e: any) => void;
  selectedRequest?: ExternalRequest;
  setRequestSelected: (value: ExternalRequest) => void;
  addRequestmodel: boolean;
  handelopenAddItem: (state: boolean) => void;
  openAddItem: boolean;
  items: ExternalItem[];
  // إضافة الحالات الجديدة
  addItem: (data: ExternalItemPayload) => void;
  isAddingItem: boolean;
  addItemError: Error | null;
  isAddItemSuccess: boolean;
  resetAddItem: () => void;
  handleDeleteItem: (id: number) => void;
  handleChangeRequestState: (newStatus: string) => void;
  isChangingState: boolean;
  isChangingSuccess: boolean;
}

const ERequestContext = createContext<ERequestProp | undefined>(undefined);

export const ERquestProvider = ({ children }: { children: ReactNode }) => {
  const [requests, setRequests] = useState<ExternalRequest[]>([]);
  const [items, setItems] = useState<ExternalItem[]>([]);
  const [addRequestmodel, setaddRequestmodel] = useState<boolean>(false);
  const [selectedRequest, setSelecteReq] = useState<ExternalRequest>();
  const [openAddItem, setOpenAddItem] = useState<boolean>(false);

  const app = useApp();

  const addItemMutation = useMutation({
    mutationKey: ["add-item"],
    mutationFn: async (data: ExternalItemPayload) => {
      const response = await axiosInstance.post("/external-items", data);
      return response.data;
    },
    onSuccess: (data) => {
      setItems([data["item"], ...items]);
      app.onToggleToast("تمت إضافة العنصر بنجاح");
      handelopenAddItem(false);

      // يمكنك هنا تحديث حالة الطلبات إذا لزم الأمر
    },
    onError: (error) => {
      app.onToggleToast("فشل في إضافة العنصر", "error");
      console.error("Error adding item:", error);
    },
  });

  function handeladdItem(data: ExternalItemPayload) {
    addItemMutation.mutate(data);
  }

  function handelopen(state: boolean) {
    setaddRequestmodel(state);
  }

  function handelopenAddItem(state: boolean) {
    setOpenAddItem(state);
    // إعادة تعيين حالة الإضافة عند فتح/إغلاق النموذج
    if (state === false) {
      addItemMutation.reset();
    }
  }

  const createRequest = useMutation({
    mutationKey: ["createRequest"],
    mutationFn: () => axiosInstance.get("/create_request"),
    onSuccess: (response) => {
      handelopen(false);
      setRequests([response.data["request"], ...requests]);
      setSelecteReq(response.data["request"]);
      app.onToggleToast(response.data["message"]);
    },
    onError: () => {
      app.onToggleToast("Please try leter", "error");
    },
  });

  const queryRequest = useQuery({
    queryKey: ["request"],
    queryFn: async () => {
      const response = await axiosInstance.get("/get_requests");
      if (response.status == 200) {
        if (response.data.length > 0) {
          setRequests(response.data);
          setSelecteReq(response.data[0]);
        }
      }
      return response;
    },
  });

  function handeladdRequest(e: any) {
    e.preventDefault();
    createRequest.mutate();
  }

  function setRequestSelected(value: ExternalRequest) {
    setSelecteReq(value);
  }

  const fetch_item = useMutation({
    mutationKey: ["fetch_item"],
    mutationFn: async () =>
      axiosInstance.get("/fetch_items/" + selectedRequest?.id),
    onSuccess: (data) => {
      setItems(data.data);
    },
  });

  const delete_item = useMutation({
    mutationKey: ["deleteItem"],
    mutationFn: async (id: number) => axiosInstance.post("delete_item/" + id),
    onSuccess: (data) => {
      app.onToggleToast("Delete Done Success");
      var newItem = items.filter((item) => item.id != data.data["id"]);
      setItems(newItem);
    },
  });

  const changeStateMutation = useMutation({
    mutationKey: ["changeRequestState", selectedRequest?.id],
    mutationFn: async (newStatus: string) => {
      const response = await axiosInstance.post(
        `/change_request_state/${selectedRequest?.id}`,
        { status: newStatus }
      );
      return response.data;
    },
    onSuccess: (data) => {
      // تحديث الحالة المحلية للطلب المختار
      setSelecteReq((prev) =>
        prev ? { ...prev, status: data.status } : undefined
      );
      // تحديث القائمة الكاملة
      setRequests((prev) =>
        prev.map((req) =>
          req.id === selectedRequest?.id ? { ...req, status: data.status } : req
        )
      );
      app.onToggleToast("Change Status Done success");
    },
    onError: () => {
      app.onToggleToast("فشل تغيير الحالة", "error");
    },
  });
  const handleDeleteItem = (id: number) => {
    delete_item.mutate(id);
  };

  const handleChangeRequestState = (state: string) => {
    changeStateMutation.mutate(state);
  };
  useEffect(() => {
    fetch_item.mutate();
  }, [selectedRequest]);

  return (
    <ERequestContext.Provider
      value={{
        requests,
        handelopen,
        handeladdRequest,
        selectedRequest,
        setRequestSelected,
        addRequestmodel,
        openAddItem,
        handelopenAddItem,
        addItem: handeladdItem,
        isAddingItem: addItemMutation.isPending,
        addItemError: addItemMutation.error,
        isAddItemSuccess: addItemMutation.isSuccess,
        resetAddItem: addItemMutation.reset,
        items,
        handleDeleteItem,
        handleChangeRequestState,
        isChangingState: changeStateMutation.isPending,
        isChangingSuccess: changeStateMutation.isSuccess,
      }}
    >
      {children}
    </ERequestContext.Provider>
  );
};

export const useErquest = () => {
  const useCo = useContext(ERequestContext);

  if (!useCo) {
    throw "None";
  }
  return useCo;
};
