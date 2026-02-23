
import ProfileCard from "./Produt-Card"
import Profile from "./Profile.jsx"

function App() {
return(
  <>
  <div className="Profile">
      <h1>My Profile Card</h1>
  </div>


  <Profile />

   
  </>
)
}
function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>Goal!</h1>;
}
function Goal(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}

export default App
