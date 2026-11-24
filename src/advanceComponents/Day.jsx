function Day({date = "YYYY-MM-DD", todayDate, number, isHoliday, title, isWeekend=false}){
    let theClass = "d";
    let span = <span className={theClass}></span>;

    if(isHoliday){
        theClass="d ev fed";
    }

    if(isWeekend){
        theClass+= " we";
    }

    if(date == todayDate) {
        theClass += " today ";
    }

    if(number){
        span = <span className={theClass} title={title}>{number}</span>
    }

    

    return span;
}

export default Day;

