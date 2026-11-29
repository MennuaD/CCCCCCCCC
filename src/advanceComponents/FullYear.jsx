import Header from "./Header.jsx";
import SmallMonth from "./SmallMonth.jsx";
import "./Fullyear.css";
import { useState } from "react";

function FullYear({ year }) {
    //Developer: Mennua Netri Herta Davis

    const [theYear, seTheYear] = useState(new Date().getFullYear());
    function updateYear($year) {
        console.log({ $year });
        seTheYear(() => $year);
    }

    const months = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const htmlData = months.map((e, i) => (
        <SmallMonth year={theYear} key={i} monthIndex={e} />
    ));

    const fullYear = (<>
        <div className="wrap">
            <Header year={theYear} $function={updateYear} />
            <div id="year" className="year">
                {htmlData}
            </div>
        </div>
    </>)

    return fullYear;

}

export default FullYear;