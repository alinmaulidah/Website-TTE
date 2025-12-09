import Navbar from "../components/Navbar";
import DashboardContent from "../components/DashboardContent";


export default function Dashboard() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "2rem" }}>
        <DashboardContent />
      </div>
    </>
  );
}
