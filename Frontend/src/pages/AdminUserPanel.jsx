import { useEffect, useState } from "react";
import axios from "axios";

function UsersPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="users">

      <div className="header">
        <h2>User Management</h2>
        <input placeholder="Search users..." />
      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.customer_id}>
                <td>{u.first_name} {u.last_name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>{u.city}</td>
                <td>
                  {u.created_at
                    ? new Date(u.created_at).toLocaleDateString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <style>{`
        .users {
          background: white;
          padding: 20px;
          border-radius: 12px;
        }

        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
        }

        input {
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 8px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          padding: 12px;
          border-bottom: 1px solid #eee;
          text-align: left;
          font-size: 14px;
        }

        th {
          background: #f9fafb;
        }

        tr:hover {
          background: #f3f4f6;
        }
      `}</style>

    </div>
  );
}

export default UsersPanel;