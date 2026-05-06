import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export function Layout() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg-base)" }}>
      <Navbar />
      <main
        style={{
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