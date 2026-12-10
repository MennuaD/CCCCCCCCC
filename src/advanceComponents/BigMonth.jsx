import React, { useState } from "react";
import "./BigMonth.css";
import Navigate from "./Navigate.jsx";
import Leaves from "./Leaves.jsx";
import BigDay from "./BigDay.jsx";
import MonthMenu from "./MonthMenu.jsx";

export default function BigMonth({
    year = new Date().getFullYear(),
    monthIndex = new Date().getMonth(),
}) {
    const [$month, set$month] = useState(monthIndex);


    function increment($pInput) {
        set$month((a) => a + $pInput);
    }


    function bigIncrement($target) {
        if ($target == -1) {
            let dif = (new Date().getMonth()) - $month;
            console.log("Difference: " + dif);
            set$month((a) => a + dif);
        }
        else{
            let dif = ($target - curMonth);
            set$month((a) => a + dif);
        }
    }

    const monthInfo = getNextMonth({ month: $month });
    const monthName = monthInfo.monthData.longName;
    let curMonth = monthInfo.monthData.key;

    const days = monthInfo.allDays.map((e, i) => {
        let isEmpty = false;
        let dayNumber = 0;
        let isWeekend = false;
        let isToday = false;
        if (e == undefined) {
            isEmpty = true;
        } else {
            dayNumber = e.no;
            isWeekend = e.isWeekend;
            isToday = e.isToday || false;
        }
        const result = <BigDay
            key={i}
            dayNumber={dayNumber}
            isEmpty={isEmpty}
            isWeekend={isWeekend}
            isToday={isToday}
        />;
        return result;
    })

    return (
        <div className="wrap">
            <header>
                <div>
                    <div className="eyebrow">Monthly Calendar | Developer: Davis, Mennua Netri Herta  Month Index: {curMonth}</div>
                    <h1>
                        <Navigate fill="black" $onClick={increment} data={-1} />
                        {monthName} <span>{monthInfo.year}</span>
                        <Navigate fill="black" $onClick={increment} data={1} />
                    </h1>
                </div>
                <Leaves />
                <p className="quote">"Autumn is a second spring when every leaf is a flower."
                    — Albert Camus</p>
                <MonthMenu $onClick={bigIncrement} />
            </header>

            <div className="card">
                <div className="dow">
                    <div>Sun</div>
                    <div>Mon</div>
                    <div>Tue</div>
                    <div>Wed</div>
                    <div>Thu</div>
                    <div>Fri</div>
                    <div>Sat</div>
                </div>
                <div className="grid" id="grid">
                    {days}
                </div>
            </div>

            <ul className="events" id="events">
                <li><b>Nov 1</b>Daylight Saving Time
                    ends</li>
                <li><b>Nov 3</b>Election Day</li>
                <li><b>Nov
                    11</b>Veterans Day</li>
                <li><b>Nov 26</b>Thanksgiving
                    Day</li>
                <li><b>Nov 27</b>Black Friday</li>
                <li><b>Nov 30</b>Cyber
                    Monday</li>
            </ul>

            <footer>U.S. dates shown. 30 days · 21 weekdays · 9 weekend
                days</footer>
        </div>);
}