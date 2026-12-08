import React, { useState } from "react";
import "./BigMonth.css";
import Navigate from "./Navigate.jsx";
import Leaves from "./Leaves.jsx";
import BigDay from "./BigDay.jsx";

export default function BigMonth({
    year = new Date().getFullYear(),
    monthIndex = new Date().getMonth(),
}) {
    const [$month, set$month] = useState(monthIndex);

    function increment($pInput) {
        set$month((a) => a + $pInput);
        console.log({ date: new Date() });
    }

    const monthInfo = getNextMonth({ month: $month });
    console.log(monthInfo);
    const monthName = monthInfo.monthData.longName;

    return (
        <div className="wrap">
            <header>
                <div>
                    <div className="eyebrow">Monthly Calendar | Developer: Davis, Mennua Netri Herta  Month Index: {$month}</div>
                    <h1>
                        <Navigate fill="black" $onClick={increment} data={-1} />
                        {monthName} <span>{monthInfo.year}</span>
                        <Navigate fill="black" $onClick={increment} data={1} />
                    </h1>
                </div>
                <Leaves />
                <p className="quote">"Autumn is a second spring when every leaf is a flower."
                    — Albert Camus</p>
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
                    <BigDay dayNumber={1} title={"Daylight Saving Time ends"} isSpecialDay={true} />
                    <BigDay dayNumber={"2"} />
                    <div className="cell"><span className="num">3</span><span className="tag t-civic" title="Election Day">Election
                        Day</span></div>
                    <div className="cell"><span className="num">4</span></div>
                    <div className="cell"><span className="num">5</span></div>
                    <div className="cell"><span className="num">6</span></div>
                    <BigDay dayNumber={7} isWeekend={true} />
                    <div className="cell weekend"><span className="num">8</span></div>
                    <div className="cell"><span className="num">9</span></div>
                    <div className="cell"><span className="num">10</span></div>
                    <div className="cell today"><span className="num">11</span>
                        <span className="tag t-holiday" title="Veterans Day">
                            Veterans Day</span></div>
                    <div className="cell"><span className="num">12</span></div>
                    <div className="cell"><span className="num">13</span></div>
                    <div className="cell weekend"><span className="num">14</span></div>
                    <div className="cell weekend"><span className="num">15</span></div>
                    <div className="cell"><span className="num">16</span></div>
                    <div className="cell"><span className="num">17</span></div>
                    <div className="cell"><span className="num">18</span></div>
                    <div className="cell"><span className="num">19</span></div>
                    <div className="cell"><span className="num">20</span></div>
                    <BigDay dayNumber={21} isToday={true} />
                    <div className="cell weekend"><span className="num">22</span></div>
                    <div className="cell"><span className="num">23</span></div>
                    <div className="cell"><span className="num">24</span></div>
                    <div className="cell"><span className="num">25</span></div>
                    <BigDay dayNumber={26} isHoliday={true} title={"Thanksgiving Day!"} />
                    <div className="cell"><span className="num">27</span><span className="tag t-other" title="Black Friday">Black
                        Friday</span></div>
                    <div className="cell weekend"><span className="num">28</span></div>
                    <div className="cell weekend"><span className="num">29</span></div>
                    <div className="cell"><span className="num">30</span><span className="tag t-other" title="Cyber Monday">Cyber
                        Monday</span></div>
                    <div className="cell empty"></div>
                    <div className="cell empty"></div>
                    <div className="cell empty"></div>
                    <div className="cell empty"></div>
                    <div className="cell empty"></div>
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