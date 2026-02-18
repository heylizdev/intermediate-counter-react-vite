import useCounter from "../hooks/useCounter";

function Counter() {
  const { countNumber, addCounter, subtractCounter, resetCounter } =
    useCounter();
  return (
    <div>
      <h2>Hey Intermediate Counter!</h2>
      <p>
        Este es un contador de nivel intermedio que implementa manejo de estado
        centralizado con Zustand,
      </p>
      <p>
        separando la lógica de la interfaz para una arquitectura más limpia y
        mantenible.
      </p>
      <br />
      <p>Interactúa con los botones para incrementar o decrementar el valor.</p>
      <p>
        También podrás resetear el contador a su valor inicial. ¡Diviértete!
      </p>
      <br />
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button onClick={addCounter}>+</button>
        <p style={{ fontSize: "16px", fontWeight: "bold" }}>
          Valor del contador: {countNumber}
        </p>
        <button onClick={subtractCounter}>-</button>
      </div>
      <br />
      <button onClick={resetCounter}>Reset</button>
    </div>
  );
}

export default Counter;
