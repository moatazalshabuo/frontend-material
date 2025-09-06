import { FaPlus } from "react-icons/fa";
import { ItemStatus, RequestStatus } from "../../Models/Store";
import PageHead from "../../components/ui/pageHead/pageHead";
import { formatDate } from "../../utilti/formatDate";
import { useErquest } from "../../context/ERequestsContext";

import { PriorityBadge } from "../../components/Store/Piorty";
import { CreditCard, SearchIcon, SendToBack } from "lucide-react";
import { BACKEND_URL } from "../../consent/api";
import { useSearchContext } from "../../context/SearchContext";
import { useNavigate } from "react-router";
import ComponentCard from "../../components/common/ComponentCard";

// Mock data

const StatusBadge: React.FC<{ status: RequestStatus | ItemStatus }> = ({
  status,
}) => {
  const statusConfig: Record<
    RequestStatus | ItemStatus,
    { bg: string; text: string; label: string }
  > = {
    pending: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Pending" },
    sent: { bg: "bg-blue-100", text: "text-blue-800", label: "Sent" },
    returned: { bg: "bg-green-100", text: "text-green-800", label: "Returned" },
    cancelled: { bg: "bg-red-100", text: "text-red-800", label: "Cancelled" },
    in_progress: {
      bg: "bg-blue-100",
      text: "text-blue-800",
      label: "In Progress",
    },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
};

const ManageExternalRequestsPage: React.FC = () => {
  const { requests, handelopen, selectedRequest, setRequestSelected, items } =
    useErquest();
  const { handleSearch } = useSearchContext();
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <PageHead
        title="External Requests"
        detils="Manage and track all external requests for stores and departments"
      />
      <ComponentCard title="External Requests">
        <div className="flex-1 flex">
          {/* Requests List - 3/10 width */}
          <div className="w-3/10 bg-white border-r border-slate-200">
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-medium text-slate-900">Requests</h2>
                {/* <button
                onClick={() => handelopen(true)}
                className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-white bg-gray-600 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <FaPlus className="mr-1" />
                Add
              </button> */}
              </div>
              <p className="text-sm text-slate-600">
                Total {requests.length} requests
              </p>
            </div>

            <div className="h-[calc(100vh-200px)] overflow-y-auto">
              {requests.map((request) => (
                <div
                  key={request.id}
                  onClick={() => setRequestSelected(request)}
                  className={`p-4 border-b border-slate-100 cursor-pointer transition-colors ${
                    selectedRequest?.id === request.id
                      ? "bg-gray-50 border-l-4 border-l-gray-500"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-slate-900">
                      #{request.id}
                    </span>
                    <StatusBadge status={request.status} />
                  </div>
                  <div className="inline-flex items-center gap-3">
                    <img src={BACKEND_URL + request.store.image} width={50} />
                    <p className="text-xl text-slate-700 mb-1">
                      {request.store.name}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-xs text-slate-500">
                      {formatDate(request.created_at)}
                    </p>
                    <div className="mt-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700">
                        {items.length} items
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Items Display - 7/10 width */}
          <div className="w-7/10 flex flex-col">
            <div className="flex-1 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Request #{selectedRequest?.id} Items
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {/* {selectedRequest?.store.name} • {selectedItems.length} items */}
                  </p>
                </div>
              </div>

              <div className="h-[calc(100vh-300px)] overflow-y-auto">
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-slate-50 sticky top-0">
                      <tr>
                        {/* أعطينا العمود الأول عرضاً كبيراً (40 %) */}
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-2/5">
                          Item
                        </th>

                        {/* الأعمدة التالية أحجامها أصغر */}
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-1/12">
                          Quantity
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-1/12">
                          Type
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-1/12">
                          Priority
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-1/6">
                          Wanted Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-1/12">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-1/5">
                          Description
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase w-20">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {items.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 text-sm font-medium text-slate-900">
                            {item.name_item}
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-900">
                            {item.quantity}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            {item.types[0].title_type == "buy" ? (
                              <>
                                <p
                                  className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium gap-2`}
                                >
                                  <CreditCard color="green" /> Buy
                                </p>
                              </>
                            ) : (
                              <>
                                <p className="inline-flex items-center px-2 py-1 rounded text-xs font-medium gap-2">
                                  <SendToBack color="red" />
                                  Borrowing
                                </p>
                              </>
                            )}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <PriorityBadge priority={item.paiorty} />
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-900">
                            {item.wanted_date
                              ? new Date(item.wanted_date).toLocaleDateString(
                                  "en-US"
                                )
                              : "-"}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <StatusBadge status={item.status} />
                          </td>
                          <td
                            className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate"
                            title={item.description}
                          >
                            {item.description?.length > 40
                              ? `${item.description.slice(0, 40)}...`
                              : item.description || "-"}
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <div className="flex gap-2">
                              <>
                                {/* <button className="text-blue-600 hover:text-blue-800 transition-colors">
                                  <FaEdit />
                                </button> */}
                                <button
                                  onClick={() => {
                                    //   handleDeleteItem(item.id);
                                    console.log("test");
                                    handleSearch(item.name_item);
                                    nav("/search");
                                  }}
                                  className="text-blue-600 hover:text-blue-800 transition-colors"
                                >
                                  <SearchIcon className="w-4 h-4" />
                                </button>
                              </>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ComponentCard>
      {/* <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
        onConfirm={confirmDialog.onConfirm}
        title={confirmDialog.title}
        message={confirmDialog.message}
        type={confirmDialog.type}
      /> */}
    </div>
  );
};

export default ManageExternalRequestsPage;
