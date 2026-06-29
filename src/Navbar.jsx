function Navbar(props) {
    console.log(props.user)
    return (
        <div className="navbar">
            <div className="imge">
                <img src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuHwQjcDkBcERSnaKenKQ0TQauuvOU8JAtYNhQ5UGOiA&s=10"/>
                <span>home</span>
                <span>contact us ?</span>
                <span>Search Job 🔍</span>
            </div>
            
        </div>
    );
}
export default Navbar ;