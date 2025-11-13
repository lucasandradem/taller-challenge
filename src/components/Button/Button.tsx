export const Button = () => {
  const handleCreateNewTransaction = () => {
    console.log("create new transaction");
  };
  return (
    <button type="button" onClick={handleCreateNewTransaction}>
      New transaction
    </button>
  );
};
