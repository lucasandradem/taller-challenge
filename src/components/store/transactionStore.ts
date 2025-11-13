import { create } from "zustand";


export const useTransactionStore = create((set) => {
  transactionsList: [],
  updateTransactionsList: ()=>set((state)=> ({transactionsList: state.transactionsList}))
});
