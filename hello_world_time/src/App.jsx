function App() {
  const currDate = new Date();

  return (
    <div>
      <h1>Ammar Amin</h1>
      <h2>{currDate.toLocaleDateString()}</h2>
      <h2>{currDate.toLocaleTimeString()}</h2>
    </div>
  );
}

export default App;