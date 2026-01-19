import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [fruit, setFruit] = useState({});
  const API_URL = "https://api.api-onepiece.com/v2/fruits/en";

  useEffect(() => {
    const fetchOnePiece = async () => {
      const res = await fetch(API_URL);

      if (!res.ok) {
        throw new Error("error");
      }
      const result = await res.json();

      const gumGumFruit = result.filter((fruit) =>
        fruit.name.includes("Gum-Gum Fruit"),
      );
      setFruit(gumGumFruit);
      console.log(gumGumFruit);
    };

    fetchOnePiece();
  }, []);

  


  return (
    <>
      <div>
        <img
          src={fruit?.filename}
          style={{
            height: 100,
            width: 100,
          }}
        />
        <h1 style={{
          color: "#000"
        }}>
          {fruit?.name}
        </h1>
        <h1 style={{
          color: "#000"
        }}>
          {fruit?.description}
        </h1>
      </div>
    </>
  );
}

export default App;
