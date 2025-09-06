import {
  FaPlus,
  FaPaperPlane,
  FaUndo,
  FaTrash,
  FaCalendar,
  FaUser,
  FaBoxes,
  FaEdit,
} from "react-icons/fa";
import { ItemStatus, RequestStatus } from "../../Models/Store";
import PageHead from "../../components/ui/pageHead/pageHead";
import { AddRequestModal } from "../../components/Store/AddRequest";
import { formatDate, formatDateTime } from "../../utilti/formatDate";
import { useErquest } from "../../context/ERequestsContext";
import Button from "../../components/ui/button/Button";
import { AddItemModal } from "../../components/Store/AddRequestItem";
import { PriorityBadge } from "../../components/Store/Piorty";
import { CreditCard, RollerCoaster, SendToBack } from "lucide-react";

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

// const mockItems: ExternalItem[] = [
//   {
//     id: 1,
//     request_id: 1,
//     name_item: "Laptops",
//     quantity: 10,
//     priority: "High",
//     status: "pending",
//     wanted_date: "2024-03-20",
//     description: "For new employees",
//   },
//   {
//     id: 2,
//     request_id: 1,
//     name_item: "Laser Printers",
//     quantity: 3,
//     priority: "Medium",
//     status: "pending",
//     wanted_date: "2024-03-22",
//     description: "Replace old printers",
//   },
//   {
//     id: 3,
//     request_id: 1,
//     name_item: "Office Chairs",
//     quantity: 15,
//     priority: "Low",
//     status: "pending",
//     wanted_date: "2024-03-25",
//     description: "New office setup",
//   },
//   {
//     id: 4,
//     request_id: 2,
//     name_item: "Monitors",
//     quantity: 8,
//     priority: "High",
//     status: "in_progress",
//     wanted_date: "2024-03-18",
//     description: "Dual monitor setup",
//   },
//   {
//     id: 5,
//     request_id: 2,
//     name_item: "Keyboards",
//     quantity: 12,
//     priority: "Medium",
//     status: "pending",
//     wanted_date: "2024-03-20",
//     description: "Mechanical keyboards",
//   },
// ];

const ExternalRequestsPage: React.FC = () => {
  const {
    requests,
    handelopen,
    selectedRequest,
    setRequestSelected,
    handelopenAddItem,
    handleDeleteItem,
    items,
    handleChangeRequestState,
  } = useErquest();

  const getActionButtons = () => {
    const buttons = [];

    console.log(selectedRequest?.status);
    if (selectedRequest?.status == "pending") {
      buttons.push(
        <Button
          key="send"
          size="sm"
          onClick={() => handleChangeRequestState("sent")}
          // onClick={handleSendRequest}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white transition-colors"
        >
          <FaPaperPlane className="mr-2 text-xs" />
          Send
        </Button>
      );
    }

    if (selectedRequest?.status === "sent") {
      buttons.push(
        <Button
          key="return"
          size="sm"
          onClick={() => handleChangeRequestState("pending")}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors"
        >
          <FaUndo className="mr-2 text-xs" />
          Return
        </Button>
      );
    }

    buttons.push(
      <Button
        key="delete"
        size="sm"
        onClick={() => handleChangeRequestState("canceled")}
        className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
      >
        <FaTrash className="mr-2 text-xs" />
        Delete
      </Button>
    );

    return buttons;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <PageHead
        title="External Requests"
        detils="Manage and track all external requests for stores and departments"
      />

      <div className="flex-1 flex">
        {/* Requests List - 3/10 width */}
        <div className="w-3/10 bg-white border-r border-slate-200">
          <div className="p-4 border-b border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium text-slate-900">Requests</h2>
              <Button
                onClick={() => handelopen(true)}
                size="sm"
                className="inline-flex items-center   text-white transition-colors"
              >
                <FaPlus className="mr-1" />
                Add
              </Button>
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
                    ? "bg-yellow-50 border-l-4 border-l-yellow-500"
                    : "hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-900">
                    Request Number {request.id}
                  </span>
                  <StatusBadge status={request.status} />
                </div>
                <p className="text-sm text-slate-700 mb-1">
                  {request.store.name}
                </p>
                <div className="flex justify-between">
                  <p className="text-xs text-slate-500">
                    {formatDate(request.created_at)}
                  </p>
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700">
                      {request.items_count} items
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
              {selectedRequest?.status === "pending" && (
                <Button
                  onClick={() => handelopenAddItem(true)}
                  size="sm"
                  className="inline-flex items-center text-sm font-medium text-white transition-colors"
                >
                  <FaPlus className=" text-xs" />
                  Add Item
                </Button>
              )}
            </div>

            <div className="h-[calc(100vh-300px)] overflow-y-auto">
              <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-slate-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                        Item
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                        Quantity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                        Priority
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                        Wanted Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">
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
                            {selectedRequest?.status === "pending" && (
                              <>
                                {/* <button className="text-blue-600 hover:text-blue-800 transition-colors">
                                  <FaEdit />
                                </button> */}
                                <button
                                  onClick={() => {
                                    handleDeleteItem(item.id);
                                  }}
                                  className="text-red-600 hover:text-red-800 transition-colors"
                                >
                                  <FaTrash />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* {selectedItems.length === 0 && (
                  <div className="p-12 text-center">
                    <FaBoxes className="mx-auto text-slate-400 text-4xl mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">
                      No Items Found
                    </h3>
                    <p className="text-slate-500 mb-4">
                      This request doesn't have any items yet.
                    </p>
                    {selectedRequest?.status === "pending" && (
                      <button
                        onClick={() => setShowAddItem(true)}
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <FaPlus className="mr-2 text-xs" />
                        Add First Item
                      </button>
                    )}
                  </div>
                )} */}
              </div>
            </div>
          </div>

          {/* Bottom Section - Request Actions */}
          <div className="bg-white border-t border-slate-200 p-6">
            <div className="flex items-center justify-between">
              {/* Request Info */}
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <FaCalendar className="text-slate-400 mr-2" />
                  <div>
                    <p className="text-xs text-slate-500">Created</p>
                    <p className="text-sm font-medium text-slate-900">
                      {selectedRequest
                        ? formatDateTime(selectedRequest.created_at)
                        : "-"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FaUser className="text-slate-400 mr-2" />
                  <div>
                    <p className="text-xs text-slate-500">Created By</p>
                    <p className="text-sm font-medium text-slate-900">
                      {selectedRequest?.created_by.name || "-"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FaBoxes className="text-slate-400 mr-2" />
                  <div>
                    <p className="text-xs text-slate-500">Status</p>
                    <div className="mt-1">
                      {selectedRequest && (
                        <StatusBadge status={selectedRequest.status} />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">{getActionButtons()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddItemModal />

      <AddRequestModal

      // stores={mockStores}
      />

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

export default ExternalRequestsPage;
