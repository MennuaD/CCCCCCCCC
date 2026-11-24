import "./css/month-detail.css"; 
import Week from "./Week.jsx";
import Header from "./Header.jsx";
function MonthDetail({year, index}) {
    const monthData = generateMonthData2(year, index);
    const months = getMonthData().map(e => e.longName);
    console.log(monthData);

    return (
        <><div className = "month-detail">
            <table>
                <caption>{months[index]}</caption>
                <Header />
                <tbody>
                    <Week startIndex={0} monthData={monthData}/>
                    <Week startIndex={1} monthData={monthData}/>
                    <Week startIndex={2} monthData={monthData}/>
                    <Week startIndex={3} monthData={monthData}/>
                    <Week startIndex={4} monthData={monthData}/>
                    <Week startIndex={5} monthData={monthData}/>
                </tbody>
            </table>
        </div></>
    );
}
export default MonthDetail;