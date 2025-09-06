import {  createContext, ReactNode, useContext, useState } from "react";


interface chatContextprops{
    Expanded : boolean;
    toggleExpanded:()=>void
}

const ChatContext = createContext<chatContextprops | undefined>(undefined)

export const ChatProvider:React.FC<{ children: React.ReactNode }> = ({children})=>{
    const [Expanded ,setExpanded] = useState(false)

    function toggleExpanded(){
        setExpanded(!Expanded)
    }
    
    return(
        <ChatContext.Provider value={{Expanded,toggleExpanded}}>
            {children}
        </ChatContext.Provider>
    )
}
export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
