function ProfileSection({ user }) {
  const { name, role, bio, isAvailable } = user;

  return (
    <div className="profile">
      <h2>{name}</h2>
      <h3>{role}</h3>
      <p>{bio}</p>
      <p className="status">{isAvailable ? "Hiring Me" : "Not Looking"}</p>
    </div>
  );
}

export default ProfileSection;
