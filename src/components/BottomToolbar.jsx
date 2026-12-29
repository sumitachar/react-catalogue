import React from "react";
import { Toolbar, Link } from "framework7-react";

const BottomToolbar = () => (
  <Toolbar tabbar bottom>
    <Link tabLink="/catalogue/" iconF7="square_list" text="Catalogue" />
  </Toolbar>
);

export default BottomToolbar;