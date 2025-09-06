import { createSlice } from "@reduxjs/toolkit";
import { Product } from "../Models/product";


interface ChatMessageType {
  id: string;
  type: "user" | "system";
  content: string;
  timestamp: Date;
  products?: Product[];
  isTyping?: boolean;
}

interface chatType {
    id:number|undefined;
    session_id:string|undefined;
    title:string | undefined;
    message : ChatMessageType[] | undefined
}

const initialchats : chatType = {
    id:undefined,
    session_id:'',
    title:'',
    message:[]
}

const ChatsSlice = createSlice({
    name:'chat',
    initialState:initialchats,
    reducers:{
        addChattitle : (state,action)=>{
            state.title = action.payload
        }
    }
})

export const { addChattitle } = ChatsSlice.actions;

export default ChatsSlice.reducer;