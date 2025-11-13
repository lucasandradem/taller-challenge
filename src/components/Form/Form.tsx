import { useState } from "react";
import { useTransactionStore } from "../store/transactionStore";
import { StyledForm } from "./Form.styles";

export const Form = () => {
  const [data, setData] = useState({
    id: 0,
    description: "",
    date: "",
    amount: 0,
  });

  const transactions = useTransactionStore((state) => state.transactionsList);
  const setTransactions = useTransactionStore(
    (state) => state.setTransactionsList
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setTransactions(data);
    console.log("submit", { transactions });
  };

  return (
    <StyledForm action="POST" onSubmit={handleSubmit} className="">
      <input
        type="text"
        placeholder="Type transaction description"
        onChange={(e) => setData({ ...data, description: e.target.value })}
      />
      <input
        type="text"
        placeholder="Type transaction date"
        onChange={(e) => setData({ ...data, date: e.target.value })}
      />
      <input
        type="number"
        placeholder="Type transaction amount"
        onChange={(e) => setData({ ...data, amount: Number(e.target.value) })}
      />

      <button type="submit">Add</button>
    </StyledForm>
  );
};
