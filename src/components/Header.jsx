import profilePhoto from "../assets/profile.jpeg";

function Header({ name, location }) {

  return (

    <div className="zp-header">

      <div className="zp-profile-photo-wrap">
        <img
          className="zp-profile-photo"
          src={profilePhoto}
          alt={`${name} — profile photo`}
        />
      </div>

      <h1 className="zp-name">
        {name}
      </h1>

      <p className="zp-location">
        {location}
      </p>

    </div>
  )
}

export default Header