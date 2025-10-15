export function ProfileView(props) {
  // allows the user to uploada new profile image.
  function profileImageHandlerCB(event) {
    const file = event.target.files[0];
    if (file) {
      const profileimageURL = URL.createObjectURL(file);
      props.onChangeImage(profileimageURL);
    }
  }

  return (
    <div className="profile-form">
      <h1>Profile </h1>
      <div>
        <img
          className="profile-Pic"
          src={props.profileImage?props.profileImage:"https://cdn-icons-png.flaticon.com/512/149/149071.png"}
          alt="users profile"
        />
        <input type="file" accept="image/*" onChange={profileImageHandlerCB} />
      </div>

      <div>
        <label>Name: {props.name}</label>
      </div>

      <div>
        <label>Age: {props.age}</label>
      </div>

      <div>
        <label>Height: {props.height} cm</label>
      </div>

      <div>
        <label>Weight: {props.weight} kg</label>
      </div>

      <div>
        <label>Goal: {props.goal} weight</label>
      </div>

      <div className="profile-container button">
        <button onClick={props.toDashboard}>Back to main</button>
        <button onClick={props.toGoals}>Change goals</button>
      </div>
    </div>
  );
}
