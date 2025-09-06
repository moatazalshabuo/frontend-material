import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Product } from "../Models/product";

interface ProductContextProps {
  openSale: boolean;
  openBorrow: boolean;
  productSelect: Product | undefined;
  setproduct: (product: Product) => void;
  setIsOpenSale: (state: boolean) => void;
  setIsOpenBorrow: (state: boolean) => void;
}

const ProductContext = createContext<ProductContextProps | undefined>(
  undefined
);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [openSale, setOpenSale] = useState<boolean>(false);
  const [openBorrow, setOpenBorrow] = useState<boolean>(false);
  const [productSelect, setProductSelect] = useState<Product | undefined>(
    undefined
  );

  function setproduct(product: Product) {
    setProductSelect(product);
  }
  function setIsOpenSale(state: boolean) {
    setOpenSale(state);
  }
  function setIsOpenBorrow(state: boolean) {
    setOpenBorrow(state);
  }
  useEffect(() => {
    console.log(productSelect);
  }, [productSelect]);
  return (
    <ProductContext.Provider
      value={{ openSale, openBorrow, productSelect, setproduct,setIsOpenBorrow,setIsOpenSale }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const product = useContext(ProductContext);
  if (!product) {
    throw new Error("useApp must be used within AppProvider");
  }
  return product;
};
