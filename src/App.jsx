import React from "react";
import { App as F7App, View } from "framework7-react";
import { f7ready } from "framework7-react";
import LeftPanel from "./components/LeftPanel";
import RightPanel from "./components/RightPanel";
import BottomToolbar from "./components/BottomToolbar";
import HomePage from "./pages/Home";
import CataloguePage from "./pages/CataloguePage";
import StocksPage from "./pages/StocksPage";
import TeamsPage from "./pages/TeamsPage";
import ProfilePage from "./pages/ProfilePage";

// Main App Component
const App = () => {
  f7ready((f7) => {
    // Framework7 initialization logic if needed
  });

  return (
    <F7App
      theme="auto"
      routes={[
        { path: "/", component: HomePage },
        { path: "/catalogue/", component: CataloguePage },
        { path: "/stock/", component: StocksPage },
        { path: "/teams/", component: TeamsPage },
        { path: "/profile/", component: ProfilePage },
      ]}
    >
      <LeftPanel />
      <RightPanel />
      <View main url="/" browserHistory />
    </F7App>
  );
};

export default App;
