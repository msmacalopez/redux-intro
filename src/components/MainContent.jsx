import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../features/user/userSlice";

const MainContent = () => {
  const { mode } = useSelector((state) => state.theme);
  const { user } = useSelector((state) => state.user);
  const [form, setForm] = useState({ ...user });

  const dispatch = useDispatch();

  const updateStore = (e) => {
    e.preventDefault();
    dispatch(setUser(form));
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <main className={`main ${mode}`}>
      <div className="card">
        <h2>Current Theme</h2>
        <p>
          <strong>{mode.toUpperCase()}</strong> mode is active!
        </p>
        <p>Redux makes global state predictable and debuggable.</p>
        <div>
          <h1>User Info</h1>
          <hr />
          <div style={{ display: "flex", justifyContent: "space-evenly" }}>
            <form onSubmit={updateStore}>
              <div>
                <label htmlFor="name">name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label htmlFor="email">email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label htmlFor="phone">phone</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleInputChange}
                />
              </div>
              <button type="submit">Update</button>
            </form>

            <div>
              <h3>{user.name}</h3>
              <h3>{user.email}</h3>
              <h3>{user.phone}</h3>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
