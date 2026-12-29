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
  BlockHeader,
} from "framework7-react";
import TopNavbar from "../components/TopNavbar";

const TeamsPage = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    email: "",
    contact: "",
  });
  const [popupOpened, setPopupOpened] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (formData.name && formData.role && formData.email) {
      setTeamMembers([...teamMembers, formData]);
      setFormData({ name: "", role: "", email: "", contact: "" });
      setPopupOpened(false);
      f7.toast.create({
        text: "Team member added successfully!",
        closeTimeout: 2000,
      }).open();
    } else {
      f7.toast.create({
        text: "Please fill all required fields!",
        closeTimeout: 2000,
      }).open();
    }
  };

  return (
    <Page>
      <Navbar title="Catalogue App">
        <NavLeft>
          <Link panelOpen="left" iconOnly>
            <Icon f7="menu" />
          </Link>
        </NavLeft>
        <NavRight>
          <Link panelOpen="right">
            <Icon f7="person_circle" />
          </Link>
        </NavRight>
      </Navbar>

      <Block strong className="text-center text-2xl text-teal-400">
        Team Members
        <p className="mt-4 text-lg text-gray-600">
          Manage your team members and their details.
        </p>
        <Button fill large onClick={() => setPopupOpened(true)} className="mt-4">
          Add New Team Member
        </Button>
      </Block>

      {/* Team Members Table */}
      <BlockTitle>Team Members Preview</BlockTitle>
      {teamMembers.length === 0 ? (
        <Block className="text-center text-gray-500">
          No team members added yet.
        </Block>
      ) : (
        <Block>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-teal-100">
                  <th className="border border-gray-300 p-2 text-left">Name</th>
                  <th className="border border-gray-300 p-2 text-left">Role</th>
                  <th className="border border-gray-300 p-2 text-left">Email</th>
                  <th className="border border-gray-300 p-2 text-left">Contact</th>
                </tr>
              </thead>
              <tbody>
                {teamMembers.map((member, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="border border-gray-300 p-2">{member.name}</td>
                    <td className="border border-gray-300 p-2">{member.role}</td>
                    <td className="border border-gray-300 p-2">{member.email}</td>
                    <td className="border border-gray-300 p-2">{member.contact || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>
      )}

      {/* Form Modal */}
      <Popup opened={popupOpened} onPopupClose={() => setPopupOpened(false)}>
        <Page>
             <TopNavbar title="Teams" />
          <Block>
            <BlockTitle>Add New Team Member</BlockTitle>
            <List form>
              <ListInput
                label="Name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., John Doe"
                required
              />
              <ListInput
                label="Role"
                type="select"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                placeholder="Select role"
                required
              >
                <option value="">Select Role</option>
                <option value="Manager">Manager</option>
                <option value="Sales">Sales</option>
                <option value="Inventory">Inventory</option>
                <option value="Support">Support</option>
              </ListInput>
              <ListInput
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="e.g., john@example.com"
                required
              />
              <ListInput
                label="Contact Number"
                type="tel"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                placeholder="e.g., +1234567890"
              />
            </List>
            <Button fill onClick={handleSubmit} className="mt-4">
              Submit
            </Button>
          </Block>
        </Page>
      </Popup>
    </Page>
  );
};

export default TeamsPage;