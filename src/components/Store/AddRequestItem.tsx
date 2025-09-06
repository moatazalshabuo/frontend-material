import { FaTimes } from "react-icons/fa";
import { useFormik } from "formik";
import * as Yup from "yup";
import AsyncSelect from "react-select/async";
import { useErquest } from "../../context/ERequestsContext";
// تأكد من وجود مكون Spinner أو استبداله
import { axiosInstance } from "../../hooks/Axios";
import CircularProgress from "@mui/material/CircularProgress";
import { useEffect } from "react";

type OptionType = { value: number; label: string };

export const AddItemModal: React.FC = () => {
  const {
    openAddItem,
    handelopenAddItem,
    selectedRequest,
    addItem, // الدالة الجديدة من الـ context
    isAddingItem, // حالة التحميل
    addItemError, // حالة الخطأ
    isAddItemSuccess, // حالة النجاح
    resetAddItem, // إعادة تعيين الحالة
  } = useErquest();

  const formik = useFormik({
    initialValues: {
      item: null as number | null,
      name_item: "",
      quantity: 1,
      paiorty: "Medium",
      type: "buy",
      wanted_date: "",
      description: "",
    },
    validationSchema: Yup.object({
      name_item: Yup.string().required("Item name is required"),
      quantity: Yup.number().min(1, "Quantity must be at least 1").required(),
      paiorty: Yup.mixed().oneOf(["High", "Medium", "Low"]).required(),
      type: Yup.mixed().oneOf(["buy", "borrowing"]).required(),
      wanted_date: Yup.date().nullable(),
    }),
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      const payload = {
        request: selectedRequest?.id,
        item: values.item || null,
        name_item: values.name_item,
        quantity: values.quantity,
        paiorty: values.paiorty,
        title_type: values.type,
        wanted_date: values.wanted_date || null,
        description: values.description || "",
        status: "pending",
      };

      addItem(payload);
      // resetForm();
    },
  });

  // إعادة تعيين النموذج عند إغلاق النافذة
  const handleClose = () => {
    resetAddItem();
    handelopenAddItem(false);
    formik.resetForm();
  };

  useEffect(() => {
    handelopenAddItem(false);
    formik.resetForm();
  }, [isAddItemSuccess]);
  // Load items from backend
  const loadOptions = async (inputValue: string): Promise<OptionType[]> => {
    if (!inputValue.trim()) return [];
    try {
      const res = await axiosInstance.get(
        `/search-items?query=${encodeURIComponent(inputValue)}`
      );
      return res.data.map((item: any) => ({
        value: item.id,
        label: item.name,
      }));
    } catch (error) {
      console.error("Error fetching items", error);
      return [];
    }
  };

  if (!openAddItem) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-99999"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={handleClose} // إغلاق النافذة عند النقر خارجها
    >
      <div
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()} // منع إغلاق النافذة عند النقر داخلها
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-slate-900">Add New Item</h3>
          <button
            onClick={handleClose}
            className="text-slate-400 hover:text-slate-600"
            disabled={isAddingItem}
          >
            <FaTimes />
          </button>
        </div>

        {/* عرض رسالة النجاح */}
        {isAddItemSuccess && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm">
            Item added successfully!
          </div>
        )}

        {/* عرض رسالة الخطأ */}
        {addItemError && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {addItemError.message || "Failed to add item"}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Select existing item */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Choose from existing items (optional)
            </label>
            <AsyncSelect
              cacheOptions
              loadOptions={loadOptions}
              defaultOptions
              isClearable
              onChange={(option) => {
                formik.setFieldValue("item", option ? option.value : null);
                formik.setFieldValue("name_item", option ? option.label : "");
              }}
              placeholder="Search items..."
              isDisabled={isAddingItem}
            />
          </div>

          {/* Item name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Item Name
            </label>
            <input
              type="text"
              {...formik.getFieldProps("name_item")}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              disabled={isAddingItem}
            />
            {formik.touched.name_item && formik.errors.name_item && (
              <p className="text-red-500 text-sm">{formik.errors.name_item}</p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              {...formik.getFieldProps("quantity")}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              disabled={isAddingItem}
            />
          </div>

          {/* Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Priority
              </label>
              <select
                {...formik.getFieldProps("paiorty")}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                disabled={isAddingItem}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Type
              </label>
              <select
                {...formik.getFieldProps("type")}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                disabled={isAddingItem}
              >
                <option value="buy">Buy</option>
                <option value="borrowing">Borrowing</option>
              </select>
            </div>
          </div>

          {/* Wanted date */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Wanted Date
            </label>
            <input
              type="date"
              {...formik.getFieldProps("wanted_date")}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              disabled={isAddingItem}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              {...formik.getFieldProps("description")}
              rows={3}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              disabled={isAddingItem}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300"
              disabled={isAddingItem}
            >
              Cancel
            </button>
            <button
              type="submit"
              onClick={() => console.log("click")}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 flex items-center justify-center"
              disabled={isAddingItem}
            >
              {isAddingItem ? (
                <>
                  <CircularProgress className="w-4 h-4 mr-2" />
                  Saving...
                </>
              ) : (
                "Save"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
