import { useEffect, useState } from "react";

function UseEffectHook() {
  const [search, setSearch] = useState("");
  useEffect(function () {
    console.log("1st render");
    return console.log("application closed");
  }, []); //1st stage og life cycle, it will call the given for one time to grab the content.

  useEffect(
    function () {
      console.log("searching......");
    },
    [search],
  );

  return (
    <div>
      <input onChange={(e) => setSearch(e.target.value)} />
    </div>
  );
}

export default UseEffectHook;
