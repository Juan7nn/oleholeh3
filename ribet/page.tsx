"use client";

import Header from "./header/page";
import HContent from "./hcontent/page";
import LeftSide from "./leftside/page";
import RightSide from "./rightside/page";
import MainContent from "./maincontent/page";
import LContent from "./lcontent/page";
import Footer from "./footer/page";

export default function Page() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", textAlign: "center" }}>
      <Header/>
      <HContent/>
      <div style={{ display: "flex" }}>
        <LeftSide/>
        <div style={{ flex: 1 }}>
          <MainContent/>
          <LContent/>
        </div>
        <RightSide/>
      </div>
      <Footer/>
    </div>
  );
}
