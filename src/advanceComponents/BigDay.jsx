import React from "react";

export default function BigDay({
    dayNumber,
    title,
    isSpecialDay = false,
    isWeekend = false,
    isToday = false,
    isHoliday = false,
    isEmpty = false, }) {

    if(isEmpty){
        return <div className="cell empty"></div>;
    }

    let className = "cell ";
    className = isWeekend ? className + "weekend" : className;
    className = isToday ? className + " big-today" : className;
    let className2 = "tag ";
    className2 = isHoliday ? className2 + " t-holiday" : className2 + "t-other";

    const normalDay = (
        <div className={className}>
            <span className="num">{dayNumber}</span>
        </div>

    )
    const specialDay = (
        <div className={className}>
            <span className="num">{dayNumber}</span>
            <span className={className2}
                title={title}>{title}</span></div>
    )

    

    let result = isSpecialDay || isHoliday ? specialDay : normalDay;

    return result;
}