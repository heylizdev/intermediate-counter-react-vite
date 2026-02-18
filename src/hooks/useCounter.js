import useCounterStore from "../zustand/counterStore";

const useCounter = () => {
  const { count, increment, decrement, reset } = useCounterStore();

  const addCounter = () => {
    increment();
  };

  const subtractCounter = () => {
    if (count > 0) {
      decrement();
    }
  };

  const resetCounter = () => {
    reset();
  };

  return {
    countNumber: count,
    addCounter,
    subtractCounter,
    resetCounter,
  };
};

export default useCounter;
