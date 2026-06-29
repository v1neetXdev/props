import Card from './Component/Card.jsx'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
function App() {
  const jobs = [
  {
    id: 1,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIqBCl92-9ug8ad3PHtsqtNUKg7qhSw-zZBAyfDhu2rQ&s=10",
    company: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$85/hr",
    location: "Bangalore, India"
  },
  {
    id: 2,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaL-7RRx5SW9qx4AJw4mjQHfar35O2ScabD2zkXUV8kg&s=10",
    company: "Amazon",
    datePosted: "1 week ago",
    post: "Senior UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    id: 3,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJIoAAfUjNmUrba97rsIouNF05lO0ImO6i-G7b-PzIlw&s=10",
    company: "Meta",
    datePosted: "5 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQORFBJAGZE6PNkkINg7mcCjFw2vIV7Hpz9jVF7StE2qA&s=10",
    company: "Apple",
    datePosted: "3 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Bangalore, India"
  },
  {
    id: 5,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6qIXhiiaYeLIaNVQbZcpvn0Vt44UbjhLcwbJ209hStA&s=10",
    company: "Microsoft",
    datePosted: "6 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$90/hr",
    location: "Noida, India"
  },
  {
    id: 6,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMZH6Uq6lNtk1u50ITFivuFtUf-xzVCZe83Gx77kEj9A&s",
    company: "Netflix",
    datePosted: "10 days ago",
    post: "Software Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$150/hr",
    location: "Remote"
  },
  {
    id: 7,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWEWX4t6pE124NtGYyCtemCnn5OP3CczJ8o70E_tg7dQ&s=10",
    company: "Adobe",
    datePosted: "4 days ago",
    post: "UI Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$100/hr",
    location: "Noida, India"
  },
  {
    id: 8,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREhl2HwMeWQRRUsGedhqUii8Flw2dDgRtYfO7Jj_NE0g&s=10",
    company: "Uber",
    datePosted: "2 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Pune, India"
  },
  {
    id: 9,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRP1908A5HP__jdriC0QnEYBo83RaR2HMlvEXcmMtCDg&s=10",
    company: "Airbnb",
    datePosted: "8 days ago",
    post: "Product Designer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$130/hr",
    location: "Remote"
  },
  {
    id: 10,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1yklrt0pnQwBy1uoTESGu-LBVe0UMta49IpBIzgJC8Q&s=10",
    company: "NVIDIA",
    datePosted: "1 day ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$160/hr",
    location: "Bangalore, India"
  }
];
  return (
    <div>
    <div className = "upperSide">
      <Navbar />
    </div>
    <div className="parent" >
      {
        jobs.map(function(elem , idx){
          return <Card key = {idx}
          logo = {elem.brandLogo}
          companyName = {elem.company}
          date = {elem.datePosted}
          post = {elem.post}
          tag1 = {elem.tag1}
          tag2 = {elem.tag2}
          pay = {elem.pay}
          location = {elem.location}
          /> 
        })
      }
     </div>
     <div className = "Lower">
      <Footer />
    </div>
     </div>
  )
}
export default App ;
