import { IoSaveSharp } from "react-icons/io5";
function Card(props) {
   console.log(props.companyName);
   
    
    return (
        <div className="card">
        <div className="top">
          <img src = {props.logo}/>
          <button>Save<IoSaveSharp className = "icon"/></button>
        </div>
        <div className="middle">
          <h2>{props.companyName} <span>{props.date}</span></h2>
          <h2>{props.post}</h2>
          <div >
            <h4 id = "one">{props.tag1}</h4>
            <h4 id = "two">{props.tag2}</h4>
          </div>
        </div>

        <div className="bottom">
          <div>
          <h2>{props.pay}</h2>
          <span id = "add">{props.location}</span>
          </div>
          <button>Apply Now</button>
        </div>
        </div>
    );
}
export  default Card ;