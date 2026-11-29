import Leaves from "./Leaves.jsx";
import Navigate from "./Navigate.jsx";
import { useState } from "react";

function Header({ $function }) {

  const [year, setYear] = useState(new Date().getFullYear());

  function increment($input) {
    let theYear = year + $input;
    setYear(() => theYear);
    if ($function) {
      $function(theYear);
    }
  }

  const header = (<>

    <header>
      <div>
        <div className="eyebrow">Year at a Glance</div>
        <h1>
          <Navigate fill="black" $onClick={increment} data={-1} />
          Calendar <span>{year}</span>
          <Navigate fill="black" $onClick={increment} data={1} />
        </h1>
      </div>
      <div className="right">
        <Leaves />
        <p className="quote">"To everything there is a season, and a time to every purpose under heaven."
          — Ecclesiastes 3:1</p>
      </div>
    </header>
  </>)

  return header;
}



export default Header;