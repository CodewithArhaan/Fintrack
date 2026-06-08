"use client";
import { createContext, useState, useContext, ReactNode, useCallback} from "react";

type Ctx = {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
};

type Monthctx = {
  Month: string;
  setMonth: (v: string) => void;
};

type refreshctx={
  refreshkey:number
  refreshpage:()=>void

}

type Budgetctx={
  isBudgetOpen:boolean
  setIsBudgetOpen:(v:boolean)=>void
}

const isOpenContext = createContext<Ctx | null>(null);
const MonthContext = createContext<Monthctx | null>(null);
const RefreshContext=createContext<refreshctx |null>(null)
const isOpenBudgetContext=createContext<Budgetctx |null>(null)



export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

const [refreshkey, setrefreshkey] = useState(0)
const [isBudgetOpen, setIsBudgetOpen] = useState(false)


const refreshpage=useCallback(() => {
  setrefreshkey((prev)=> prev+1)
},[])


  const getMonthAndYear = () => {
    const Time = new Date();
    const Year = Time.getFullYear().toString();
    const month = String(Time.getMonth() + 1).padStart(2, "0");
    return `${Year}-${month}`;
  };
  const [Month, setMonth] = useState(getMonthAndYear());

  return (
    <isOpenBudgetContext.Provider value={{ isBudgetOpen, setIsBudgetOpen }}>

    <isOpenContext.Provider value={{ isOpen, setIsOpen }}>
      <MonthContext.Provider value={{ Month, setMonth }}>
       <RefreshContext.Provider value={{refreshkey,refreshpage}}>

          {children}
       </RefreshContext.Provider>
        
      </MonthContext.Provider>
    </isOpenContext.Provider>
    </isOpenBudgetContext.Provider>
  );
};

export const useIsOpen = () => {
  const ctx = useContext(isOpenContext);
  if (!ctx) throw new Error("useIsOpen must be inside AppProvider");
  return ctx;
};
export const useMonth = () => {
  const ctx = useContext(MonthContext);
  if (!ctx) throw new Error("useMonth must be inside AppProvider ");
  return ctx;
};

export const useRefresh = () => {
  const ctx = useContext(RefreshContext);
  if (!ctx) throw new Error("useRefresh must be inside AppProvider ");
  return ctx;
};

export const useOpenBudget = () => {
  const ctx = useContext(isOpenBudgetContext);
  if (!ctx) throw new Error("useOpenBudget must be inside AppProvider ");
  return ctx;
};


