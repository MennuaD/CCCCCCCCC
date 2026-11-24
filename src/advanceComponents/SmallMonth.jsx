import Day from "./Day";
import './SmallMonth.css';
function SmallMonth({ year, monthIndex }) {
    const currentDate = new Date();
    const formattedDate = getStringDate(currentDate);
    let monthData = generateMonthData(year, monthIndex);
    let divs = monthData.allDays.map((e, i) => {
        let result = <Day key={i}/>;
        if (e) {
            result = <Day date={e.date} todayDate={formattedDate} key={i} number={e.no} isWeekend={e.isWeekend}/>
        }
        return result;
    })

    
    const padded = String(monthIndex + 1).padStart(2, "0");
    const input = year + "-" + padded;
    
    const isCurrentMonth = formattedDate.indexOf(input) >= 0;
    let className = "month ";
    className = isCurrentMonth ? "month current " : "month";

    const smallMonth =
        <section className={className}>
            <div className="mhead">
                <span className="mname caption">{monthData.monthData.longName}</span>
                <span className="mnum">{padded}</span>
                {year}</div>
            <div className="dow">
                <div>S</div>
                <div>M</div>
                <div>T</div>
                <div>W</div>
                <div>T</div>
                <div>F</div>
                <div>S</div>
            </div>
            <div className="days">
                {divs}
            </div>
        </section>

    return smallMonth;

}

export default SmallMonth;