import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Profile.css";


export default function Profile() {
  const [user, setUser] = useState({
    full_name: "",
    email: "",
  });

  const [name, setName] = useState("");
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState(null); // { type: 'success' | 'error', text }

  const [password, setPassword] = useState({
    old_password: "",
    new_password: "",
  });
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState(null);

  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/profile/");
      setUser(res.data);
      setName(res.data.full_name);
    } catch (err) {
      console.error("Failed to fetch profile:", err);
    }
  };

  const updateProfile = async () => {
    setProfileMessage(null);
    setIsLoadingProfile(true);
    try {
      await api.put("/profile/", { full_name: name });
      setProfileMessage({ type: "success", text: "Profile updated successfully." });
      fetchProfile();
    } catch (err) {
      setProfileMessage({
        type: "error",
        text: err.response?.data?.detail || "Failed to update profile.",
      });
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const changePassword = async () => {
    setPasswordMessage(null);

    if (!password.old_password || !password.new_password) {
      setPasswordMessage({ type: "error", text: "Please fill in both password fields." });
      return;
    }

    if (password.new_password.length < 8) {
      setPasswordMessage({ type: "error", text: "New password must be at least 8 characters." });
      return;
    }

    setIsChangingPassword(true);
    try {
      await api.put("/profile/password", password);
      setPasswordMessage({ type: "success", text: "Password changed successfully." });
      setPassword({ old_password: "", new_password: "" });
    } catch (err) {
      setPasswordMessage({
        type: "error",
        text: err.response?.data?.detail || "Failed to change password.",
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  const deleteAccount = async () => {
    if (!window.confirm("Delete your account permanently? This cannot be undone.")) return;

    setIsDeleting(true);
    try {
      await api.delete("/profile/");
      localStorage.removeItem("token");
      window.location.href = "/login";
    } catch (err) {
      setIsDeleting(false);
      alert("Failed to delete account. Please try again.");
    }
  };

  const initials = (user.full_name || "U")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="page-heading">
          <h1>My Profile</h1>
          <p>Manage your account information and security settings.</p>
        </div>

        {/* Identity summary */}
        <div className="profile-summary">
          <div className="profile-avatar">{initials}</div>
          <div>
            <div className="profile-summary-name">{user.full_name || "User"}</div>
            <div className="profile-summary-email">{user.email}</div>
          </div>
        </div>

        {/* Account info */}
        <section className="profile-card">
          <h2>Account Information</h2>

          {profileMessage && (
            <div className={`inline-message inline-message--${profileMessage.type}`}>
              {profileMessage.text}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" value={user.email} disabled />
          </div>

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={updateProfile}
            disabled={isLoadingProfile}
          >
            {isLoadingProfile ? "Saving..." : "Update Profile"}
          </button>
        </section>

        {/* Password */}
        <section className="profile-card">
          <h2>Change Password</h2>

          {passwordMessage && (
            <div className={`inline-message inline-message--${passwordMessage.type}`}>
              {passwordMessage.text}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="old_password">Current Password</label>
            <input
              id="old_password"
              type="password"
              placeholder="••••••••"
              value={password.old_password}
              onChange={(e) =>
                setPassword({ ...password, old_password: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="new_password">New Password</label>
            <input
              id="new_password"
              type="password"
              placeholder="At least 8 characters"
              value={password.new_password}
              onChange={(e) =>
                setPassword({ ...password, new_password: e.target.value })
              }
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={changePassword}
            disabled={isChangingPassword}
          >
            {isChangingPassword ? "Changing..." : "Change Password"}
          </button>
        </section>

        {/* Danger zone */}
        <section className="profile-card profile-card--danger">
          <h2>Danger Zone</h2>
          <p className="danger-text">
            Deleting your account is permanent and cannot be undone. All your data,
            chats, and history will be lost.
          </p>
          <button
            className="btn btn-danger-solid"
            onClick={deleteAccount}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete Account"}
          </button>
        </section>
      </div>
    </div>
  );
}