import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { axiosInstance } from "../../hooks/Axios";
import { ErrorState } from "../../components/feedback/ErrorCompents";
import { EmptyState } from "../../components/feedback/EmptyState";
import { FaCartPlus, FaProductHunt } from "react-icons/fa";
import PageHead from "../../components/ui/pageHead/pageHead";
import { StoreCard } from "../../components/requests/StoreRequestCard";
import { BACKEND_URL } from "../../consent/api";
import { useNavigate } from "react-router";
import Button from "../../components/ui/button/Button";
import { Calendar, Clock, Home } from "lucide-react";
import { colors } from "../../utilti/colors";
import { formatDate } from "../../utilti/formatDate";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";

interface StorePendingData {
  id: number;
  name: string;
  image: string | null; // لأن ممكن الصورة تكون null أو فارغة
  pending_count: number;
  last_pending_date: string; // isoformat يعطينا string بصيغة ISO 8601
}
export default function RequestByStore() {
  const [storesRequest, setStoreRequest] = useState<StorePendingData[]>([]);
  const nav = useNavigate();
  const query = useQuery({
    queryKey: ["get_requests"],
    queryFn: async () => {
      const response = await axiosInstance.get("stores_with_pending_requests");
      if (response.status == 200) {
        console.log(response.data);
        setStoreRequest(response.data);
      }
      return response;
    },
  });
  function refetchData() {
    query.refetch();
  }

  if (query.isLoading) {
    return <div className="flex justify-center items-center"></div>;
  } else if (query.isError) {
    return (
      <ErrorState
        message={
          "We couldn’t process your data because it’s in an unsupported format. Please check your input and try again"
        }
        restText={"Refrech"}
        handleReset={refetchData}
        handleError={() => {}}
      ></ErrorState>
    );
  } else if (query.isSuccess && query.data.data.length == 0) {
    return (
      <div className="w-1/2 m-auto">
        <EmptyState
          icon={
            <FaCartPlus
              className="w-10 h-10 "
              style={{ color: colors.primaryColor }}
            ></FaCartPlus>
          }
          message={"No data is currently available to display."}
        >
          <Button onClick={() => nav("/")} className="text-white">
            <Home></Home> Go Home
          </Button>
        </EmptyState>
      </div>
    );
  } else {
    return (
      <div>
        <PageMeta
          title="Stores Requests"
          description="This is React.js Form Elements  Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
        />
        <PageBreadcrumb pageTitle="Stores Requests" />
        <ComponentCard title="Stores">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-start">
              {storesRequest.map((store, _) => (
                <div className="bg-white p-4 rounded-2xl border">
                  <div className="flex gap-2">
                    <div className="border p-1 rounded-xl">
                      <img
                        src={BACKEND_URL + store.image}
                        width={50}
                        height={50}
                      ></img>
                    </div>
                    <div className="">
                      <p className="text-gray-800 text-md">
                        {store.name.toUpperCase()}
                      </p>
                      <p
                        className="text-gray-500 text-sm flex items-center gap-1"
                        style={{ fontSize: 13 }}
                      >
                        Last Request:<Calendar size={10}></Calendar>{" "}
                        {formatDate(store.last_pending_date)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex justify-between ">
                    <button
                      className="text-sm border rounded p-2"
                      style={{
                        fontSize: 12,
                        backgroundColor: colors.primaryColor,
                        color: "white",
                      }}
                      onClick={() => nav("/manage-requests/" + store.id)}
                    >
                      View
                    </button>
                    <button
                      className="text-sm border rounded p-2"
                      style={{ fontSize: 12 }}
                      onClick={() => nav("/manage-requests/" + store.id)}
                    >
                      Count Requests : {store.pending_count}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ComponentCard>
      </div>
    );
  }
}
