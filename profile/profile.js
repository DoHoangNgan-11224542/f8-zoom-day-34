function UsersList() {
  const [users, setUsers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((users) => setUsers(users))
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="profile-container">
      <ul>
        {loading && (
          <li className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Đang tải...</p>
          </li>
        )}
        {users.map((user) => (
          <li key={user.id}>
            <p>Tên: {user.name}</p>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
            <p>Đường: {user.address?.street}</p>
            <p>Thành phố: {user.address?.city}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const app = (
  <>
    <h1>Profile</h1>
    <UsersList />
  </>
);

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(app);
