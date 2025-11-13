import { useTransactionStore } from "../store/transactionStore";

export const List = () => {
  const transactionList = useTransactionStore((state) => state.transactionList);

  return (
    <div>
      {transactionList.map((item) => (
        <>
          <p>{item.description}</p>
          <p>{item.date}</p>
          <p>{item.amount}</p>
        </>
      ))}
    </div>
  );
};
