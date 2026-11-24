import Month from "./Month.jsx";
import Developer from "./Developer.jsx";
import MonthDetail from "./MonthDetail.jsx";

function Calendar({ year, mode }) {

    const months = Array.from({ length: 12 }, (_, x) => x);

    const summary = (<>
        <div id="fullYear">
            <h1>{year} Calendar: ZiXuan Wu</h1>
            {months.map((month, i) => {
                return <Month key={i} year={year} index={month} />;
            })}
        </div>
    </>);

    const detail = (<>
        <div id="full-year-detail">
            <h1>{year} Calendar: Mennua Netri Herta Davis</h1>
            {months.map((month, i) => {
                return <MonthDetail key={i} year={year} index={month} />;
            })}
        </div>
    </>);

    const displayMode = mode == "detail" ? detail : summary;

    return (
        <>
            {
                displayMode
            }
            <Developer />
        </>
    );
}

export default Calendar;