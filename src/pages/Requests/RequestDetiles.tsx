import { useEffect, useState } from "react";
import {
  Download,
  Mail,
  Calendar,
  ShoppingCart,
  HandCoins,
  Clock,
  CheckCircle,
  XCircle,
  Package,
  Tag,
  Layers,
  Plus,
  Printer,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../../hooks/Axios";
import { StoreType } from "../../Models/Store";
import { RequestType } from "../../Models/RequetType";
import { useParams } from "react-router";
import CircularProgress from "@mui/material/CircularProgress";
import { BACKEND_URL } from "../../consent/api";
import PageHead from "../../components/ui/pageHead/pageHead";
import { colors } from "../../utilti/colors";

const RequestInvoicePage = () => {
  // Mock data based on the provided JSON structure

  const param = useParams();
  const [store, setStore] = useState<StoreType | undefined>();
  const [requests, setRequests] = useState<RequestType[]>([]);
  const [isLoading, setIsloading] = useState(true);

  const getStatusColor = (status: any) => {
    switch (status) {
      case "pending":
        return "text-yellow-700 bg-yellow-100 border-yellow-300";
      case "approved":
        return "text-green-700 bg-green-100 border-green-300";
      case "rejected":
        return "text-red-700 bg-red-100 border-red-300";
      case "completed":
        return "text-blue-700 bg-blue-100 border-blue-300";
      default:
        return "text-gray-700 bg-gray-100 border-gray-300";
    }
  };

  const getStatusIcon = (status: any) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "approved":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getRequestTypeColor = (type: any) => {
    switch (type) {
      case "buy":
        return "text-green-700 bg-green-100 border-green-300";
      case "borrow":
        return "text-blue-700 bg-blue-100 border-blue-300";
      case "return":
        return "text-purple-700 bg-purple-100 border-purple-300";
      default:
        return "text-gray-700 bg-gray-100 border-gray-300";
    }
  };

  const formatDate = (dateString: any) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const query = useQuery({
    queryKey: ["get-request"],
    queryFn: async () => {
      const response = await axiosInstance.get("/get-request", {
        params: { id_request: param["id"] },
      });
      if (response.status == 200) {
        console.log(response.data);
        setStore(response.data["store"]);
        setRequests(response.data["reuests"]);
      }
      setInterval(() => {
        setIsloading(false);
      }, 500);
      return response;
    },
  });
  useEffect(() => {
    console.log(requests);
  }, [query.data]);
  if (isLoading)
    return (
      <div className="h-dvh flex items-center justify-center">
        <CircularProgress></CircularProgress>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}

      <PageHead title="Request Details" detils="View and manage store requests">
        <div className="flex items-center space-x-3">
          <button className="text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-100">
            <Download className="w-5 h-5" />
          </button>
          <button
            onClick={() => window.print()}
            className="text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-100"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </PageHead>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Store Header */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-50 px-8 py-6 border-b-2 border-gray-200">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-white rounded-lg shadow-md flex items-center justify-center overflow-hidden">
                    {store?.image ? (
                      <img
                        className="w-full h-full object-cover"
                        src={store.image}
                        alt={store.name}
                        onError={(e: any) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />
                    ) : null}
                    <div
                      className="w-full h-full  flex items-center justify-center"
                      style={{ display: store?.image ? "none" : "flex" }}
                    >
                      <img
                        src={BACKEND_URL + store?.image}
                        className="w-15 h-15 rounded-2xl"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-1">
                    Request By {store?.name || "Store Name"}
                  </h1>

                  <div className="flex items-center mt-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      <Package className="w-4 h-4 mr-1" />
                      {/* {requests.length} Request {requests.length !== 1 ? 's' : ''} */}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">Generated on</div>
                <div className="text-lg font-semibold text-gray-900">
                  {formatDate(new Date().toISOString())}
                </div>
              </div>
            </div>
          </div>

          {/* Request Details */}
          <div className="p-8">
            <div className="space-y-8">
              {requests.map((request, _) => (
                <div
                  key={request.id}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  {/* Request Header */}
                  <div className="bg-gray-50 px-6 py-4 border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <h3 className="text-xl font-semibold text-gray-900">
                          Request #{request.id}
                        </h3>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getRequestTypeColor(
                            request.type_request
                          )}`}
                        >
                          {request.type_request === "buy" ? (
                            <ShoppingCart className="w-4 h-4 mr-1" />
                          ) : request.type_request === "borrow" ? (
                            <HandCoins className="w-4 h-4 mr-1" />
                          ) : (
                            <Package className="w-4 h-4 mr-1" />
                          )}
                          {request.type_request.charAt(0).toUpperCase() +
                            request.type_request.slice(1)}{" "}
                          Request
                        </span>
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                            request.status
                          )}`}
                        >
                          {getStatusIcon(request.status)}
                          <span className="ml-1 capitalize">
                            {request.status}
                          </span>
                        </span>
                      </div>
                      <div className="text-sm text-gray-500">
                        Created: {formatDate(request.created_at)}
                      </div>
                    </div>
                  </div>

                  {/* Request Content */}
                  <div className="p-6">
                    <div className="p-5 flex justify-between">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Location Item
                        </label>
                        <p className="text-lg font-semibold text-gray-900 mt-1 flex gap-1">
                          <img
                            className="h-10 w-10"
                            src={BACKEND_URL + request.item.store.image}
                          />
                          {request.item.store.name}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 block">
                          Contact
                        </label>
                        <button
                          className="text-white hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-100 m-2"
                          style={{ backgroundColor: colors.primaryColor }}
                        >
                          <Mail className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Item Information */}
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <Package className="w-5 h-5 mr-2 text-blue-600" />
                            Item Information
                          </h4>
                          <div className="bg-white border border-gray-200 rounded-lg p-4">
                            <div className="space-y-3">
                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Item Name
                                </label>
                                <p className="text-lg font-semibold text-gray-900 mt-1">
                                  {request.item.name}
                                </p>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Item ID
                                  </label>
                                  <p className="text-gray-900 font-medium">
                                    #{request.item.id}
                                  </p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Manufacture Year
                                  </label>
                                  <p className="text-gray-900 font-medium">
                                    {request.item.manufacture_year}
                                  </p>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Available Quantity
                                  </label>
                                  <p className="text-gray-900 font-medium">
                                    {request.item.quantity} units
                                  </p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Requested Quantity
                                  </label>
                                  <p className="text-blue-600 font-bold text-lg">
                                    {request.quantity} units
                                  </p>
                                </div>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Purchase Date
                                </label>
                                <p className="text-gray-900 font-medium">
                                  {formatDate(request.item.purchase_date)}
                                </p>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Item Status
                                </label>
                                <span
                                  className={
                                    `inline-flex items-center px-2 py-1 rounded-full text-xs font-medium1 ` +
                                      request.item.status ==
                                    "sale"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-gray-100 text-gray-800"
                                  }
                                >
                                  {request.item.status.charAt(0).toUpperCase() +
                                    request.item.status.slice(1)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Category Hierarchy */}
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <Layers className="w-5 h-5 mr-2 text-blue-600" />
                            Category Hierarchy
                          </h4>
                          <div className="space-y-2">
                            {[
                              {
                                level: "Level 1",
                                value: request.item.level1,
                                color: "bg-blue-100 text-blue-800",
                              },
                              {
                                level: "Level 2",
                                value: request.item.level2,
                                color: "bg-indigo-100 text-indigo-800",
                              },
                              {
                                level: "Level 3",
                                value: request.item.level3,
                                color: "bg-purple-100 text-purple-800",
                              },
                              {
                                level: "Level 4",
                                value: request.item.level4,
                                color: "bg-pink-100 text-pink-800",
                              },
                              {
                                level: "Level 5",
                                value: request.item.level5,
                                color: "bg-red-100 text-red-800",
                              },
                            ].map((category, idx) => (
                              <div
                                key={idx}
                                className="flex items-center space-x-3"
                              >
                                <span className="text-sm font-medium text-gray-500 w-16">
                                  {category.level}:
                                </span>
                                <span
                                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${category.color}`}
                                >
                                  <Tag className="w-3 h-3 mr-1" />
                                  {category.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Request Details */}
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                            Request Details
                          </h4>
                          <div className="bg-white border border-gray-200 rounded-lg p-4">
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Request Type
                                  </label>
                                  <p className="text-gray-900 font-medium capitalize">
                                    {request.type_request}
                                  </p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Status
                                  </label>
                                  <p className="text-gray-900 font-medium capitalize">
                                    {request.status}
                                  </p>
                                </div>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Created Date
                                </label>
                                <p className="text-gray-900 font-medium">
                                  {formatDate(request.created_at)}
                                </p>
                              </div>
                              <div>
                                <label className="text-sm font-medium text-gray-500">
                                  Created By (User ID)
                                </label>
                                <p className="text-gray-900 font-medium">
                                  #{request.created_by!.username}
                                </p>
                              </div>
                              {request.borrow_date && (
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Borrow Date
                                  </label>
                                  <p className="text-gray-900 font-medium">
                                    {formatDate(request.borrow_date)}
                                  </p>
                                </div>
                              )}
                              {request.return_date && (
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Return Date
                                  </label>
                                  <p className="text-gray-900 font-medium">
                                    {formatDate(request.return_date)}
                                  </p>
                                </div>
                              )}
                              {request.detiles && (
                                <div>
                                  <label className="text-sm font-medium text-gray-500">
                                    Additional Details
                                  </label>
                                  <p className="text-gray-700 mt-1">
                                    {request.detiles}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Timeline */}
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <Clock className="w-5 h-5 mr-2 text-blue-600" />
                            Request Timeline
                          </h4>
                          <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <Plus className="w-4 h-4 text-blue-600" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">
                                  Request Created
                                </p>
                                <p className="text-sm text-gray-500">
                                  {formatDate(request.created_at)}
                                </p>
                                <p className="text-xs text-gray-400">
                                  By User #{request.created_by?.id}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3">
                              <div
                                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                                  request.status === "pending"
                                    ? "bg-yellow-100"
                                    : request.status === "approved"
                                    ? "bg-green-100"
                                    : request.status === "rejected"
                                    ? "bg-red-100"
                                    : "bg-gray-100"
                                }`}
                              >
                                {getStatusIcon(request.status)}
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 capitalize">
                                  Status: {request.status}
                                </p>
                                <p className="text-sm text-gray-500">
                                  Current status of the request
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 py-6 border-t">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600">
                <p>Request Management System</p>
                <p className="mt-1">
                  Generated on{" "}
                  {new Date().toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="text-right text-sm text-gray-600">
                <p className="font-medium">{store?.name} Store</p>
                <p>© 2024 Inventory Management System</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestInvoicePage;
