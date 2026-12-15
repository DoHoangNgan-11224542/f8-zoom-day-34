function Counter() {
  const [value, setValue] = React.useState(0);
  return (
    <>
      <div className="counter-container">
        <button className="btn-increase" onClick={() => setValue(value + 1)}>
          +
        </button>
        <h2 className={value > 0 ? "green" : value < 0 ? "red" : "gray"}>
          {value}
        </h2>
        <button className="btn-decrease" onClick={() => setValue(value - 1)}>
          -
        </button>
      </div>
    </>
  );
}

const app = (
  <>
    <h1>Counter</h1>
    <Counter />
  </>
);

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(app);
