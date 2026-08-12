import { Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import { useModeStore } from "./store/modeStore";
export default function Layout() {
  const mode = useModeStore((state) => state.mode);
  return (
    <>
      <div className="app">
        <Header />
        <div className={`main ${mode === "edit" && "main-bordered"}`}>
          <div className="main-container">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}
