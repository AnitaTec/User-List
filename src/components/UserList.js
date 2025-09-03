import { useSelector } from "react-redux";

const UserList = () => {
  const users = useSelector((state) => state.users.list);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <ul>
        {users.map((user) => (
          <li
            key={user.id}
            style={{
              marginBottom: "10px",
              padding: "10px",
            }}
          >
            <span style={{ fontWeight: "bold", fontSize: "16px" }}>
              {user.name}
            </span>
            <span style={{ marginLeft: "10px", color: "#555" }}>
              {user.email}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
