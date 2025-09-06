import { CheckCircle, ShoppingBag } from "lucide-react";
import { useProduct } from "../../context/ProductContext";
import CustomModal from "../Diolgs/DiolgsComponent";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FaBoxes } from "react-icons/fa";
import Avatar from "@mui/material/Avatar";
import { BACKEND_URL } from "../../consent/api";
import Button from "../ui/button/Button";
import { colors } from "../../utilti/colors";
import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../../hooks/Axios";
import { useEffect, useState } from "react";
import Alert from "../ui/alert/Alert";

// import { CheckCircle } from "lucide-react";

export default function HandleBorrowProduct() {
  const { openBorrow, setIsOpenBorrow, productSelect } = useProduct();

  const schema = yup.object().shape({
    quantity: yup
      .number()
      .max(productSelect?.quantity ?? 1)
      .required("Quantity is required"),
    item: yup.string(),
    detiles: yup.string(),
    type_request: yup.string(),
    borrow_date: yup.date().required("Borrowin Date is required"),
    return_date: yup.date().required("Borrowin Date is required"),
  });
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      quantity: 1,
      item: `${productSelect?.id}`,
      detiles: "",
      type_request: "borrow",
      borrow_date: undefined,
      return_date: undefined,
    },
  });
  const mutation = useMutation({
    mutationKey: ["create_request"],
    mutationFn: (data) => axiosInstance.post("create/request", data),
    onError: (error: any) => {
      const messages = error.response?.data?.messages || {};
      Object.entries(messages).forEach(
        ([field, messages]: [string, string[]]) => {
          setError(field as any, {
            type: "server",
            message: messages[0], // فقط أول رسالة
          });
        }
      );
    },
  });
  const onSubmit = (data: any) => {
    mutation.mutate(data);
    // هنا يمكن استدعاء دالة الإرسال أو mutation
    reset(); // إعادة تعيين النموذج بعد الإرسال الناجح
  };
  useEffect(() => {
    if (productSelect?.id) {
      setValue("item", `${productSelect.id}`);
    }
  }, [productSelect?.id, setValue]);
  return (
    <CustomModal
      closed={openBorrow}
      onOpen={() => {}}
      onClose={() => setIsOpenBorrow(false)}
      titleDiolg={"Request For Buy"}
      titleIcon={
        <ShoppingBag
          className="w-6 h-6 text-blue-600"
          style={{ color: colors.primaryColor }}
        />
      }
    >
      <div className="mb-3">
        {mutation.isError ? (
          <Alert
            title="somethin wrong"
            variant={"error"}
            message="Something went wrong please try leter"
          ></Alert>
        ) : (
          <></>
        )}
      </div>
      {mutation.isSuccess ? (
        <div className="text-center py-8 space-y-4">
          <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-green-600">Success!</h3>
          <p className="text-gray-600">Request has been sent successfully.</p>

          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => {
                setIsOpenBorrow(false);
                mutation.reset();
              }}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
            >
              Close
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Item */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Item *
            </label>
            <div className="p-4 space-y-3">
              <h3 className="font-semibold text-slate-900 text-base leading-tight">
                {productSelect?.name}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {/* <FaWarehouse className="text-slate-400 text-sm" /> */}
                <div>
                  <Avatar>
                    <img
                      src={`${BACKEND_URL}${productSelect?.store.image}`}
                      alt=""
                    />
                  </Avatar>

                  <p className="text-xs text-slate-500 font-medium">
                    Store Location
                  </p>
                  <p className="text-sm text-slate-900 font-medium">
                    {productSelect?.store.name}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <FaBoxes className="text-slate-400 text-sm" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Quantity
                    </p>
                    <p className="text-sm text-slate-900 font-medium">
                      {productSelect?.quantity.toLocaleString()} units
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <input
              {...register("item")}
              type="hidden"
              value={productSelect?.id ?? ""}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              placeholder="Enter item name"
            />
            {errors.item && (
              <p className="text-sm text-red-500">{errors.item.message}</p>
            )}
          </div>
          <input type="hidden" {...register("type_request")} />
          {/* Quantity */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Quantity *
            </label>
            <input
              {...register("quantity")}
              type="number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              placeholder="Enter quantity"
            />
            {errors.quantity && (
              <p className="text-sm text-red-500">{errors.quantity.message}</p>
            )}
          </div>

          <div className="space-y-2 flex gap-2">
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Borrowing Date *
              </label>
              <input
                {...register("borrow_date")}
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="Enter quantity"
              />
              {errors.borrow_date && (
                <p className="text-sm text-red-500">
                  {errors.borrow_date.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700">
                Return Date *
              </label>
              <input
                {...register("return_date")}
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="Enter quantity"
              />
              {errors.return_date && (
                <p className="text-sm text-red-500">
                  {errors.return_date.message}
                </p>
              )}
            </div>
          </div>
          {/* Detiles */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Additional Details
            </label>
            <textarea
              {...register("detiles")}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              rows={4}
              placeholder="Any extra notes or description..."
            />
            {errors.detiles && (
              <p className="text-sm text-red-500">{errors.detiles.message}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 justify-end">
            <Button
              variant="outline"
              onClick={() => {
                reset();
                setIsOpenBorrow(false);
              }}
            >
              Cancel
            </Button>
            <Button size="sm" type="submit">
              {mutation.isPending ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving...
                </>
              ) : (
                "Submit Request"
              )}
            </Button>
          </div>
        </form>
      )}
    </CustomModal>
  );
}
