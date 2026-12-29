import React, { useState } from "react";
import {
  Page,
  Navbar,
  NavLeft,
  NavRight,
  Link,
  Icon,
  Block,
  Button,
  Popup,
  BlockTitle,
  List,
  ListInput,
  f7,
} from "framework7-react";
import TopNavbar from "../components/TopNavbar";

const ProfilePage = () => {
  // Mock user data (replace with actual user data from your app's state or API)
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john@example.com",
    bio: "Passionate about fashion and technology!",
    avatar: "https://via.placeholder.com/150", // Placeholder image
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [popupOpened, setPopupOpened] = useState(false);

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
  };

  const handlePasswordSubmit = () => {
    if (
      passwordData.currentPassword &&
      passwordData.newPassword &&
      passwordData.confirmPassword
    ) {
      if (passwordData.newPassword === passwordData.confirmPassword) {
        // Simulate password change logic (replace with actual API call)
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        setPopupOpened(false);
        f7.toast.create({
          text: "Password changed successfully!",
          closeTimeout: 2000,
        }).open();
      } else {
        f7.toast.create({
          text: "New password and confirm password do not match!",
          closeTimeout: 2000,
        }).open();
      }
    } else {
      f7.toast.create({
        text: "Please fill all fields!",
        closeTimeout: 2000,
      }).open();
    }
  };

  return (
    <Page>
          <TopNavbar title="Profile" />

      <Block strong className="text-center">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={user.avatar}
            alt="Profile"
            className="w-24 h-24 rounded-full border-2 border-teal-400 mb-4"
          />
          <h2 className="text-2xl font-bold text-teal-400">{user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
          <p className="text-gray-500 mt-2">{user.bio}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <Button
            fill
            className="w-40"
            onClick={() => setPopupOpened(true)}
          >
            Change Password
          </Button>
          <Button outline className="w-40">
            Edit Profile
          </Button>
        </div>
      </Block>

      {/* Profile Details */}
      <BlockTitle>Profile Details</BlockTitle>
      <List>
        <ListItem title="Name" text={user.name} />
        <ListItem title="Email" text={user.email} />
        <ListItem title="Bio" text={user.bio || "Not set"} />
      </List>

      {/* Change Password Modal */}
      <Popup opened={popupOpened} onPopupClose={() => setPopupOpened(false)}>
        <Page>
          <Navbar title="Change Password">
            <NavRight>
              <Link popupClose>Close</Link>
            </NavRight>
          </Navbar>
          <Block>
            <BlockTitle>Change Your Password</BlockTitle>
            <List form>
              <ListInput
                label="Current Password"
                type="password"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Enter current password"
                required
              />
              <ListInput
                label="New Password"
                type="password"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
                required
              />
              <ListInput
                label="Confirm New Password"
                type="password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                required
              />
            </List>
            <Button fill onClick={handlePasswordSubmit} className="mt-4">
              Submit
            </Button>
          </Block>
        </Page>
      </Popup>
    </Page>
  );
};

export default ProfilePage;