import "./css/month-summary.css"; 
function Month({year, index}){

    function getDaysInMonth(year, month){
        return new Date(year, month + 1, 0)
        .getDate();
    }

    const months = getMonthData().map(e => e.shortName);
    return <>
    <div className="month">
        <sup>{year}</sup>
        <span>{months[index]}</span>
        <sub>{getDaysInMonth(year, index)}
        </sub>
        </div>
    </>;
}
export default Month;