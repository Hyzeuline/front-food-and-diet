import { useState, type ReactNode } from "react";
import { MenuContext, type DayResponse } from "../MenuContext";

type TProps = {
  children: ReactNode;
};

const MenuContextProvider = ({ children }: TProps) => {
  const [menu, setMenu] = useState<DayResponse[] | null>(null);

  return (
    <MenuContext.Provider value={{ menu, setMenu }}>
      {children}
    </MenuContext.Provider>
  );
};

export default MenuContextProvider;
