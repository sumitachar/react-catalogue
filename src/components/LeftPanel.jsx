import React from "react";
import { Panel, Page, Navbar, List, ListItem } from "framework7-react";

const LeftPanel = () => (
  <Panel left cover>
    <Page>
      <Navbar title="Menu" />
      <List>
        <ListItem link="/" title="Home" panelClose />
        <ListItem link="/catalogue/" title="Catalogue" panelClose />
        <ListItem link="/stock/" title="Stocks" panelClose />
        <ListItem link="/teams/" title="Teams" panelClose />
      </List>
    </Page>
  </Panel>
);

export default LeftPanel;