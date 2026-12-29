import React from "react";
import { Page, Navbar, Block, Link, NavLeft, NavRight, Icon } from "framework7-react";
import BottomToolbar from "../components/BottomToolbar";
import TopNavbar from "../components/TopNavbar";

const HomePage = () => (
  <Page>
   <TopNavbar title="Home" />
    <Block strong className="text-center text-2xl text-teal-400">
      Welcome to the Home Page!
      <p className="mt-4 text-lg text-gray-600">
        This is the landing page for our Catalogue App.
      </p>
    </Block>
      <BottomToolbar />
  </Page>
);

export default HomePage;