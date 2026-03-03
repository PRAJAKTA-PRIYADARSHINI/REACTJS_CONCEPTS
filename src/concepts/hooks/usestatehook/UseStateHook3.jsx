import React, { useState } from "react";
import UserCard from "./UserCard";
import { Atom } from "react-loading-indicators";

const  UseStateHook3 = () => {
  const [userData, setUserData] = useState([]);
//   userData, which stores the fetched users (initially an empty array)
  const[loading,setLoading]=useState(false)
//   loading, which tracks whether the data is currently being fetched (initially false)
//   loading → tells whether data is currently loading.
//   Initially false (nothing is loading).

  const fdata = async () => {
    setLoading(true)
    // When the “Fetch Data” button is clicked, the asynchronous function fdata runs, sets loading to true to display the spinner
    try {
      const response = await fetch("https://api.github.com/users");
      const res = await response.json();
      setTimeout(()=>{
        setUserData(res)
        //   2-second delay (added with setTimeout just to demonstrate loading), stores the result in userData and turns loading back to false
        setLoading(false)
        //   Turns loading off → spinner disappears.
      },2000)
    //   Waits 2 seconds (just for demo loading effect).
    //   Saves API data into userData.
    
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const deleteUser = (id) => {
  
    const filterUser = userData.filter((ele) => ele.id !== id);
    // Keep all users whose id is NOT equal to the clicked user’s id.
    setUserData(filterUser);
    // When you click delete on a specific user card, that user’s id is sent to this function.Now we must remove that user from the array and update the UI.

    // The component also defines a deleteUser function that removes a specific user by filtering the userData array based on the user’s id and updating the state, which automatically re-renders the UI
  };

  return (
    <div className="container">
      <button onClick={fdata} className="fetch-btn">Fetch Data</button>
      <div>
        {
          loading?<div>
            <Atom color="#32cd32" size="medium" text="" textColor="#1e4ff2"/>
          </div>:<div className="user-grid">
            {/* if loading is true, an Atom loading indicator is shown; otherwise, the component maps over userData and renders a UserCard for each user */}
        {userData.map((user) => (
          <UserCard
            key={user.id}
            name={user.login}
            image={user.avatar_url}
            id={user.id}
            profileUrl={user.html_url}
          
            deleteuser={deleteUser}
          />
        //   <UserCard data={user} deleteuser={deleteUser} />
        //   or
        //   const UserCard = ({ data, deleteuser }) => {return <h3>{data.login}</h3>;};
        ))}
      </div>
        }
      </div>

    </div>
  );
};

export default UseStateHook3;

// If loading === true
// → show the spinner
// → do NOT show users

// If loading === false
// → hide spinner
// → run map() and display all users

// So the map() must be inside the false part of the ternary.
// Why not put map() outside?
// Then:
// Spinner and users would appear together
// While loading, the old user list might still show
// UI would look wrong
// “If data is loading → show loader.
// If data is ready → loop through users and show cards.”

// What happens without loading state
// Problem:
// API call takes time (network delay).
// During that time:
// userData is still empty array.
// UI shows nothing.
// User thinks:
// “Button is not working 😕”
// So UX becomes bad.

// Purpose of loading state
// loading tells React:
// “Data is coming… please show a loader instead of blank screen.”

// Can we skip loading state?
// Yes, but only when:
// Data is already available
// OR API response is instant
// OR you don’t care about UX (not recommended)
// In real apps → loading state is MUST.

// We use loading state so the UI can show a spinner while data is being fetched, instead of showing an empty or confusing screen before map() displays the users.