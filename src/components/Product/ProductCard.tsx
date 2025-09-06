import {
  FaTools,
  FaHardHat,
  FaOilCan,
  FaCogs,
  FaSearch,
  FaCalendarAlt,
  FaBoxes,
} from "react-icons/fa";
import { ReactNode, useState } from "react";
import { Product } from "../../Models/product";
import { NavLink, useNavigate } from "react-router";
import Avatar from "@mui/material/Avatar";
import { BACKEND_URL } from "../../consent/api";
import { DateFormate } from "../../utilti/extractParam";
import { colors } from "../../utilti/colors";
import { getStatusBadge } from "../../utilti/statusBage";
import { MoreVertical, Repeat, ShoppingCart, CreditCard } from "lucide-react";
import { useProduct } from "../../context/ProductContext";
import Tooltip from "@mui/material/Tooltip";
import Button from "../ui/button/Button";

interface ProductCardProps {
  product: Product;
}

function getLevelIcon(level: string): ReactNode {
  switch (level) {
    case "drilling":
      return <FaHardHat className="text-orange-500 text-lg" />;
    case "exploration":
      return <FaSearch className="text-blue-500 text-lg" />;
    case "production":
      return <FaOilCan className="text-green-500 text-lg" />;
    case "operations":
      return <FaCogs className="text-purple-500 text-lg" />;
    case "maintenance":
      return <FaTools className="text-red-500 text-lg" />;
    default:
      return <FaCogs className="text-gray-500 text-lg" size={35} />;
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const [open, setOpen] = useState(false);
  const { setproduct, setIsOpenSale, setIsOpenBorrow } = useProduct();
  const navigator = useNavigate();

  function handleBorrowing() {
    setproduct(product);
    setTimeout(() => {
      setIsOpenBorrow(true);
    }, 200);
  }
  function handleSale() {
    setproduct(product);
    setIsOpenSale(true);
  }

  // const [isLiked, setLiked] = useState<boolean>(false);
  return (
    <div className="bg-white rounded border border-slate-200 hover:shadow-md hover:border-slate-300 duration-200 overflow-hidden h-fit">
      {/* Header Section */}
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-100 rounded-lg">
              {getLevelIcon("ff")}
            </div>
            <div>
              <Tooltip title={product.name}>
                <>
                  <h3 className="font-semibold text-slate-900 text-base leading-tight">
                    {product.name.substring(1, 50)}
                  </h3>
                  {getStatusBadge(product.status)}
                </>
              </Tooltip>
              <p className="text-xs text-slate-500 mt-0.5 capitalize">
                {/* {product.level} Equipment */}
              </p>
            </div>
          </div>
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
            >
              <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>

            {/* Dropdown Menu */}
            {open && (
              <div className="absolute right-0 mt-2 w-40 z-10 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg shadow-md">
                <ul className="text-sm text-gray-700 dark:text-gray-200">
                  {product.status! === "borrow" && (
                    <li
                      onClick={handleBorrowing}
                      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-600 flex items-center gap-2 cursor-pointer"
                    >
                      <Repeat className="w-4 h-4" />

                      <small>Request Borrowing</small>
                    </li>
                  )}
                  {product.status! === "sale" && (
                    <li
                      onClick={handleSale}
                      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-600 flex items-center gap-2 cursor-pointer"
                    >
                      <CreditCard className="w-4 h-4" />
                      <small>Request Sale</small>
                    </li>
                  )}

                  {/* <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-600 flex items-center gap-2 text-red-600 dark:text-red-400 cursor-pointer">
                    <ShoppingCart className="w-4 h-4" />
                    <small>Add to cart</small>
                  </li> */}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-4">
          {/* <FaWarehouse className="text-slate-400 text-sm" /> */}
          <NavLink
            to={"/store/" + product.store.id}
            className={"flex items-center gap-2"}
          >
            <Avatar>
              <img src={`${BACKEND_URL}${product.store.image}`} alt="" />
            </Avatar>
            <div>
              <p className="text-xs text-slate-500 font-medium">
                Store Location
              </p>
              <p className="text-sm text-slate-900 font-medium">
                {product.store.name.substring(1, 50)}
              </p>
            </div>
          </NavLink>

          <div className="flex items-center gap-2">
            <FaBoxes className="text-slate-400 text-sm" />
            <div>
              <p className="text-xs text-slate-500 font-medium">Quantity</p>
              <p className="text-sm text-slate-900 font-medium">
                {product.quantity.toLocaleString()} units
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <FaCalendarAlt className="text-slate-400 text-sm" />
          <div>
            <p className="text-xs text-slate-500 font-medium">Purchase Date</p>
            <p className="text-sm text-slate-900">
              {DateFormate(product.purchase_date)}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="px-4 py-3 border-t border-slate-100">
        <div className="flex items-center justify-center gap-3">
          <Button
          size="sm"
          variant="outline"
          
          className="bg-white border"
            onClick={() => {
              navigator(`/product/${product.id}`);
            }}
            style={{borderRadius:0}}
          >
            similar items
          </Button>
          <Button
          size="sm"
          className="text-white hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500 "
            onClick={() => {
              navigator(`/product/${product.id}`);
            }}
            style={{borderRadius:0}}
          >
            show Details
          </Button>
        </div>
      </div>
    </div>
  );
}
