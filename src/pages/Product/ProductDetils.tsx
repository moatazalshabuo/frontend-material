import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaTools,
  FaHardHat,
  FaOilCan,
  FaCogs,
  FaSearch,
  FaCalendarAlt,
  FaWarehouse,
  FaBoxes,
  FaArrowLeft,
  FaBarcode,
  FaIndustry,
  FaUserTie,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaHistory,
  FaExclamationTriangle,
  FaCheckCircle,
  FaChartLine,
} from "react-icons/fa";
import { Product } from "../../Models/product";
import { LoadingPage } from "../../components/feedback/LoadingPage";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { API_BASE_URL } from "../../consent/api";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";



// Mock data - replace with your API call

function getLevelIcon(level: string): React.ReactNode {
  switch (level) {
    case "drilling":
      return <FaHardHat className="text-orange-500 text-xl" />;
    case "exploration":
      return <FaSearch className="text-blue-500 text-xl" />;
    case "production":
      return <FaOilCan className="text-green-500 text-xl" />;
    case "operations":
      return <FaCogs className="text-purple-500 text-xl" />;
    case "maintenance":
      return <FaTools className="text-red-500 text-xl" />;
    default:
      return <FaCogs className="text-blue-500 text-xl" />;
  }
}

function getStatusConfig(status: string): {
  color: string;
  bgColor: string;
  borderColor: string;
  icon: React.ReactNode;
} {
  switch (status.toLowerCase()) {
    case "good":
    case "excellent":
    case "operational":
      return {
        color: "text-emerald-700",
        bgColor: "bg-emerald-50",
        borderColor: "border-emerald-200",
        icon: <FaCheckCircle className="text-emerald-500" />,
      };
    case "needs maintenance":
    case "fair":
    case "warning":
      return {
        color: "text-amber-700",
        bgColor: "bg-amber-50",
        borderColor: "border-amber-200",
        icon: <FaExclamationTriangle className="text-amber-500" />,
      };
    case "poor":
    case "damaged":
    case "critical":
      return {
        color: "text-red-700",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
        icon: <FaExclamationTriangle className="text-red-500" />,
      };
    default:
      return {
        color: "text-slate-700",
        bgColor: "bg-slate-50",
        borderColor: "border-slate-200",
        icon: <FaCheckCircle className="text-slate-500" />,
      };
  }
}
export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  // const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>("overview");
  const mutation = useMutation({
    mutationKey:['id'],
    mutationFn:async (id:number)=>{
      const response = await axios.get(API_BASE_URL + `/product/${id}`)
      return response.data
    }
  })


  useEffect(()=>{
    mutation.mutate(parseInt(id!))
  },[])

  useEffect(()=>{
    setProduct(mutation.data)
  },[mutation.data])

  if (mutation.isPending) {
    return (
     <LoadingPage />
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaExclamationTriangle className="text-red-500 text-xl" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              Equipment Not Found
            </h3>
            <p className="text-slate-500 mb-6">
              The equipment you're looking for doesn't exist or has been
              removed.
            </p>
            <button
              onClick={()=>{navigate(-1)}}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FaArrowLeft className="mr-2 text-xs" />
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  const statusConfig = getStatusConfig('none');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
    
     <PageBreadcrumb pageTitle="Equipment Details"></PageBreadcrumb>
      <div className=" mx-auto p-6">
        {/* Equipment Overview Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6">
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-100 rounded-xl">
                  {getLevelIcon("N/A")}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-1">
                    {product.name}
                  </h2>
                  <p className="text-slate-600 capitalize">
                    {product.level2} Equipment
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <FaBarcode className="text-slate-400 text-sm" />
                    <span className="text-sm text-slate-600">
                      Serial: {"N/A"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig.color} ${statusConfig.bgColor} ${statusConfig.borderColor} mb-2`}
                >
                  <div className="mr-2">{statusConfig.icon}</div>
                  {"N/A"}
                </div>
                {/* <p className="text-2xl font-bold text-slate-900">
                  ${product.price?.toLocaleString()}
                </p>
                <p className="text-sm text-slate-500">Purchase Price</p> */}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FaBoxes className="text-slate-400" />
                  <span className="text-sm font-medium text-slate-600">
                    Quantity
                  </span>
                </div>
                <p className="text-lg font-semibold text-slate-900">
                  {product.quantity} units
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FaWarehouse className="text-slate-400" />
                  <span className="text-sm font-medium text-slate-600">
                    Location
                  </span>
                </div>
                <p className="text-lg font-semibold text-slate-900">
                  {product.store.name}
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FaCalendarAlt className="text-slate-400" />
                  <span className="text-sm font-medium text-slate-600">
                    Purchased
                  </span>
                </div>
                <p className="text-lg font-semibold text-slate-900">
                  {product.purchase_date}
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FaClock className="text-slate-400" />
                  <span className="text-sm font-medium text-slate-600">
                    Warranty
                  </span>
                </div>
                <p className="text-lg font-semibold text-slate-900">
                  {"N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="border-b border-slate-200">
            <nav className="flex">
              {[
                { id: "overview", label: "Overview", icon: FaIndustry },
                { id: "specifications", label: "Specifications", icon: FaCogs },
                { id: "maintenance", label: "Maintenance", icon: FaTools },
                { id: "history", label: "History", icon: FaHistory },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600 bg-blue-50"
                      : "border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <tab.icon className="text-sm" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    Equipment Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <FaIndustry className="text-slate-400" />
                      <div>
                        <p className="text-sm text-slate-500">Manufacturer</p>
                        <p className="font-medium text-slate-900">
                          {product.manufacture_year}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaBarcode className="text-slate-400" />
                      <div>
                        <p className="text-sm text-slate-500">Model</p>
                        <p className="font-medium text-slate-900">
                          {product.level3}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaMapMarkerAlt className="text-slate-400" />
                      <div>
                        <p className="text-sm text-slate-500">
                          Detailed Location
                        </p>
                        <p className="font-medium text-slate-900">
                          {"N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <FaUserTie className="text-slate-400" />
                      <div>
                        <p className="text-sm text-slate-500">
                          Responsible Person
                        </p>
                        <p className="font-medium text-slate-900">
                          {product.store.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaPhoneAlt className="text-slate-400" />
                      <div>
                        <p className="text-sm text-slate-500">Contact Number</p>
                        <p className="font-medium text-slate-900">
                          {product.store.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <FaIndustry className="text-slate-400" />
                      <div>
                        <p className="text-sm text-slate-500">Supplier</p>
                        <p className="font-medium text-slate-900">
                          {"N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Specifications Tab */}
            {activeTab === "specifications" && (
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* {Object.entries(product.specifications || {}).map(
                    ([key, value]) => (
                      <div key={key} className="bg-slate-50 rounded-lg p-4">
                        <dt className="text-sm font-medium text-slate-600 capitalize">
                          {key.replace("_", " ")}
                        </dt>
                        <dd className="text-lg font-semibold text-slate-900 mt-1">
                          {value}
                        </dd>
                      </div>
                    )
                  )} */}
                </div>
              </div>
            )}

            {/* Maintenance Tab */}
            {activeTab === "maintenance" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h4 className="font-semibold text-amber-800 mb-2">
                      Last Maintenance
                    </h4>
                    <p className="text-amber-700">{"N/A"}</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-2">
                      Next Maintenance
                    </h4>
                    <p className="text-blue-700">{"N/A"}</p>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Maintenance Schedule
                </h3>
                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-600">
                    Maintenance schedule and detailed information would be
                    displayed here.
                  </p>
                </div>
              </div>
            )}

            {/* History Tab */}
            {activeTab === "history" && (
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Maintenance History
                </h3>
                <div className="space-y-4">
                  {/* {product.maintenance_history?.map((record, index) => (
                    <div key={index} className="bg-slate-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-slate-900">
                          {record.type}
                        </h4>
                        <span className="text-sm text-emerald-600 font-medium">
                          {record.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <span>{record.date}</span>
                        <span>•</span>
                        <span>Technician: {record.technician}</span>
                      </div>
                    </div>
                  ))} */}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-between">
          {/* <button
            onClick={handleDelete}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors"
          >
            <FaTrash className="mr-2 text-xs" />
            Delete Equipment
          </button> */}
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
              <FaChartLine className="mr-2 text-xs" />
              View Analytics
            </button>
            {/* <button
              onClick={handleEdit}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FaEdit className="mr-2 text-xs" />
              Edit Equipment
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};
