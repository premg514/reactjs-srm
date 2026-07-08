import { useEffect } from "react";

function Cleanup() {
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Timer completed!");
    }, 3000);

    return () => {
      clearTimeout(timer);
      console.log("Cleanup: Timer cleared");
    };
  }, []);

  return <h1>Hello React</h1>;
}

export default Cleanup;
