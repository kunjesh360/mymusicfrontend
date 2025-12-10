import { useContext, useMemo, useState } from "react"
import { RecoilRoot, useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import Dashboard from "./components/Dashboard";
import NavBar from "./components/Navbar";

function App() {
  return (
    <div>
      <RecoilRoot>
        <NavBar/>
      </RecoilRoot>
    </div>
  )
}


export default App
