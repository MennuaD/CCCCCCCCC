import Navigate from "./Navigate.jsx";
import { useState } from "react";
import "./MonthMenu.css";

function MonthMenu({ 
   $onClick
 }){
    
    return (
    
    <section id="month-menu">
    <div className=" " data-month="0" onClick={() => $onClick(0)}>January</div>
    <div className=" " data-month="1" onClick={() => $onClick(1)}>February</div>
    <div className=" " data-month="2" onClick={() => $onClick(2)}>March</div>
    <div className=" " data-month="3" onClick={() => $onClick(3)}>April</div>
    <div className=" " data-month="4" onClick={() => $onClick(4)}>May</div>
    <div className=" " data-month="5" onClick={() => $onClick(5)}>June</div>
    <div className=" " data-month="6" onClick={() => $onClick(6)}>July</div>
    <div className=" " data-month="7" onClick={() => $onClick(7)}>August</div>
    <div className=" " data-month="8" onClick={() => $onClick(8)}>September</div>
    <div className=" " data-month="9" onClick={() => $onClick(9)}>October</div>
    <div className=" " data-month="10" onClick={() => $onClick(10)}>November</div>
    <div className=" " data-month="11" onClick={() => $onClick(11)}>December</div>
    <div className=" " data-month="Today" onClick={() => $onClick(-1)}>Today</div>
    </section>
    );
}


export default MonthMenu;