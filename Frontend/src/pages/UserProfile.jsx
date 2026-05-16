import { useEffect, useState } from "react";
import axios from "axios";

function UserProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [data, setData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/users/${user.customer_id}`
      );
      setData(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const updateProfile = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/users/${user.customer_id}`,
        {
          first_name: data.first_name,
          last_name: data.last_name,
          city: data.city,
          state: data.state,
          country: data.country,
        }
      );

      alert("Profile updated");
      setEditMode(false);
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <div className="profile-loading">Loading...</div>;
  if (!data) return <div>No user found</div>;

  return (
    <div className="profile-page">

      {/* HEADER CARD */}
      <div className="profile-header">
        <div className="avatar">
          {data.first_name?.charAt(0)}
        </div>

        <div>
          <h2>
            {data.first_name} {data.last_name}
          </h2>
          <p>{data.email}</p>
        </div>

        <button
          className="edit-btn"
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* DETAILS CARD */}
      <div className="profile-card">

        <div className="row">
          <label>First Name</label>
          {editMode ? (
            <input name="first_name" value={data.first_name} onChange={handleChange} />
          ) : (
            <span>{data.first_name}</span>
          )}
        </div>

        <div className="row">
          <label>Last Name</label>
          {editMode ? (
            <input name="last_name" value={data.last_name} onChange={handleChange} />
          ) : (
            <span>{data.last_name}</span>
          )}
        </div>

        <div className="row">
          <label>Email</label>
          <span className="locked">{data.email}</span>
        </div>

        <div className="row">
          <label>Phone</label>
          <span className="locked">{data.phone}</span>
        </div>

        <div className="row">
          <label>City</label>
          {editMode ? (
            <input name="city" value={data.city} onChange={handleChange} />
          ) : (
            <span>{data.city}</span>
          )}
        </div>

        <div className="row">
          <label>State</label>
          {editMode ? (
            <input name="state" value={data.state} onChange={handleChange} />
          ) : (
            <span>{data.state}</span>
          )}
        </div>

        <div className="row">
          <label>Country</label>
          {editMode ? (
            <input name="country" value={data.country} onChange={handleChange} />
          ) : (
            <span>{data.country}</span>
          )}
        </div>

        {editMode && (
          <button className="save-btn" onClick={updateProfile}>
            Save Changes
          </button>
        )}
      </div>

      <style>{`
        .profile-page {
          padding: 40px;
          background: #f5f7fb;
          min-height: 100vh;
          font-family: Arial;
        }

        /* HEADER */
        .profile-header {
          display: flex;
          align-items: center;
          gap: 15px;
          background: white;
          padding: 20px;
          border-radius: 16px;
          margin-bottom: 20px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        .avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: #2563eb;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: bold;
        }

        .edit-btn {
          margin-left: auto;
          padding: 8px 12px;
          border: 1px solid #2563eb;
          background: white;
          color: #2563eb;
          border-radius: 8px;
          cursor: pointer;
        }

        /* CARD */
        .profile-card {
          background: white;
          padding: 25px;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          max-width: 600px;
        }

        .row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #eee;
        }

        label {
          font-size: 13px;
          color: #666;
        }

        span {
          font-weight: 500;
        }

        input {
          padding: 6px 10px;
          border: 1px solid #ddd;
          border-radius: 6px;
        }

        .locked {
          opacity: 0.6;
        }

        .save-btn {
          margin-top: 15px;
          width: 100%;
          padding: 10px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
        }

        .profile-loading {
          padding: 40px;
        }
      `}</style>
    </div>
  );
}

export default UserProfile;