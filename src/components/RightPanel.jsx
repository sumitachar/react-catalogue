import React from "react";
import { Panel, Page, Navbar, List, ListItem } from "framework7-react";

const RightPanel = () => (
  <Panel right cover>
    <Page>
      <Navbar title="Profile" />
      <List>
        <ListItem link="/profile/" title="My Account" panelClose />
        <ListItem link="/settings/" title="Settings" panelClose />
        <ListItem title="Logout" panelClose onClick={() => {
          // Replace with actual logout logic (e.g., clear auth token, redirect)
          f7.toast.create({
            text: "Logged out successfully!",
            closeTimeout: 2000,
          }).open();
        }} />
      </List>
    </Page>
  </Panel>
);

export default RightPanel;