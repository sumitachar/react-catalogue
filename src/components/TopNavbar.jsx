import React from "react";
import { Navbar, NavLeft, NavRight, Link, Icon } from "framework7-react";

const TopNavbar = ({ title }) => {
  return (
    <Navbar>
      <NavLeft>
        <Link panelOpen="left" iconOnly>
          <Icon f7="menu" />
        </Link>
        <span className="ml-2 font-semibold text-lg">{title}</span>
      </NavLeft>

      <NavRight>
        <Link panelOpen="right" iconOnly>
          <Icon f7="person_circle" />
        </Link>
      </NavRight>
    </Navbar>
  );
};

export default TopNavbar;
