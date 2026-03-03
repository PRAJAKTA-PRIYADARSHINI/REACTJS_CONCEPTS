import React from 'react';

const UserCard = ({ name, image, id, profileUrl, deleteuser }) => {
  return (
    <div className="card">
      <img src={image} alt={name} style={{ width: "100px", borderRadius: "50%" }} />
      <h3>{name}</h3>
      <p>User ID: {id}</p>
      <button className="view-btn" onClick={() => window.open(profileUrl, "_blank")}>
        View Profile
      </button>
      
 
      <button className="delete-btn" onClick={() => deleteuser(id)}>
        Delete
      </button>
    </div>
  );
};

export default UserCard;