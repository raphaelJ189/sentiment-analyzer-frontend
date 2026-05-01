import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export function Layout() {
  return (
    <div
      className="noise-bg scanlines"
      style={{ minHeight: "100vh", position: "relative" }}
    >
      <Navbar />
      <main
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "860px",
          margin: "0 auto",
          padding: "40px 24px 80px",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
