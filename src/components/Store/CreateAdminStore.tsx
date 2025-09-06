import { useState } from "react";
import { User, Mail, Store, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import CustomModal from "../Diolgs/DiolgsComponent";
import { StoreType } from "../../Models/Store";
import Alert from "../ui/alert/Alert";
import { API_BASE_URL } from "../../consent/api";
import { colors } from "../../utilti/colors";
import '../../style/animations.css'
// ✅ Validation Schema
const schema = yup.object().shape({
  username: yup.string().required("Username is required"),
  first_name: yup.string().required("First name is required"),
  last_name: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  store: yup.string().required("Store is required"),
});

// ✅ API Call
const addUser = async (data: any) => {
  const response = await axios.post(
    API_BASE_URL + "/register/admin-stroe",
    data
  );
  return response.data;
};

export default function CreateAdminStore({
  store,
}: {
  store: StoreType | null;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      store: `${store?.id}`, // ✅ default value for <select>
      username: "", // optional
      first_name: "",
      last_name: "",
      email: "",
    },
  });

  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: () => {
      setIsSuccess(true);
    },
    onError: (error) => {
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
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsSuccess(false);
    reset();
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsSuccess(false);
    reset();
  };
  const handleAddAnother = () => {
    setIsSuccess(false);
    reset();
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`bg-[${colors['primaryColor']}] hover:bg-white hover:text-[${colors['primaryColor']}] text-white px-2 py-2 rounded-xl font-semibold text-md shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 fide-in`}
      >
        <User className="w-4 h-4" />
        Add Admin
      </button>

      <CustomModal
        closed={isOpen}
        onOpen={handleOpen}
        onClose={handleClose}
        titleDiolg={"Add Admin"}
        titleIcon={<User className="w-6 h-6 text-blue-600" />}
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

        {isSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-green-600">Success!</h3>
            <p className="text-gray-600">User has been added successfully.</p>

            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handleClose}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Close
              </button>
              <button
                onClick={handleAddAnother}
                className={`px-4 py-2 bg-[${colors['primaryColor']}] text-white rounded-lg hover:bg-blue-700 transition`}
              >
                Add Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Username *
              </label>
              <div className="relative">
                <input
                  {...register("username")}
                  type="text"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="Enter username"
                />
                <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              </div>
              {errors.username && (
                <p className="text-sm text-red-500">
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* First Name */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                First Name *
              </label>
              <input
                {...register("first_name")}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                placeholder="Enter first name"
              />
              {errors.first_name && (
                <p className="text-sm text-red-500">
                  {errors.first_name.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Last Name *
              </label>
              <input
                {...register("last_name")}
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                placeholder="Enter last name"
              />
              {errors.last_name && (
                <p className="text-sm text-red-500">
                  {errors.last_name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Email Address *
              </label>
              <div className="relative">
                <input
                  {...register("email")}
                  type="email"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  placeholder="example@email.com"
                />
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              </div>
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Store */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Store *
              </label>

              <div className="relative">
                {/* <select
                  {...register("store")}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 appearance-none bg-white"
                >
                  <option value="">Select a store</option>
                  <option value="store1">Main Store</option>
                  <option value="store2">Downtown Branch</option>
                  <option value="store3">Mall Location</option>
                  <option value="store4">North Branch</option>
                  <option value="store5">South Branch</option>
                </select> */}
                <p className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 appearance-none bg-white">
                  Store : {store?.name}
                </p>
                <input type="hidden" {...register("store")} value={store?.id} />
                <Store className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <div className="absolute right-3 top-3.5 pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
              {errors.store && (
                <p className="text-sm text-red-500">{errors.store.message}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-all duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {mutation.isPending ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  "Add User"
                )}
              </button>
            </div>
          </form>
        )}
      </CustomModal>
    </>
  );
}
