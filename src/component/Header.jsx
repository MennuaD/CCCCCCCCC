function Header({caption}){
    const header = (<>
    <caption>{caption}</caption>
    <thead>
        <tr>
            <td>S</td>
            <td>M</td>
            <td>T</td>
            <td>W</td>
            <td>T</td>
            <td>F</td>
            <td>S</td>
        </tr>
    </thead>
    </>)
    return header;
}

export default Header;