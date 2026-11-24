
function Week({startIndex, monthData}){
    let i = startIndex * 7;

    const getNo = (e) => {
        if(e){
            return e.no;
        }else{
            return " ";
        }
    };
    return (<>
        <tr>
            <td>{getNo(monthData[i + 0])}</td>
            <td>{getNo(monthData[i + 1])}</td>
            <td>{getNo(monthData[i + 2])}</td>
            <td>{getNo(monthData[i + 3])}</td>
            <td>{getNo(monthData[i + 4])}</td>
            <td>{getNo(monthData[i + 5])}</td>
            <td>{getNo(monthData[i + 6])}</td>
        </tr>
    </>)
}

export default Week;