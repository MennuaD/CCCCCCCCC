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
          <Navigate fill="red" $onClick={increment} data={-1} />
          Calendar <span>{year}</span>
          <Navigate fill="green" $onClick={increment} data={1} />
        </h1>
      </div>
      <div className="right">
        <div className="leaves" aria-hidden="true">
          <svg viewBox="0 0 64 64">
            <path d="M32 4c4 8 14 6 18 4-2 6 4 12 10 12-6 4-6 12-2 16-6 0-10 6-10 12-6-4-12-2-16 2-4-4-10-6-16-2 0-6-4-12-10-12 4-4 4-12-2-16 6 0 12-6 10-12 4 2 14 4 18-4z" fill="#b5502b"></path>
            <path d="M32 18v44" stroke="#5a2d16" strokeWidth="2.5" strokeLinecap="round"></path>
          </svg>
          <svg viewBox="0 0 64 64">
            <path d="M32 6C18 18 14 34 32 58 50 34 46 18 32 6z" fill="#d98c2b"></path>
            <path d="M32 14v46M32 30l-8-6M32 40l9-7" stroke="#7a4a12" strokeWidth="2" strokeLinecap="round"></path>
          </svg>
          <svg viewBox="0 0 64 64">
            <path d="M32 6c-6 10-20 12-22 26 8-2 12 4 10 10 6-4 10 0 12 6 2-6 6-10 12-6-2-6 2-12 10-10C52 18 38 16 32 6z" fill="#6b7a3a"></path>
            <path d="M32 16v44" stroke="#3a4418" strokeWidth="2.2" strokeLinecap="round"></path>
          </svg>
        </div>
        <p className="quote">"To everything there is a season, and a time to every purpose under heaven."
          — Ecclesiastes 3:1</p>
      </div>
    </header>
  </>)

  return header;
}



export default Header;