import Header from "./components/Header";
import ProfileSection from "./components/ProfileSection";
import JobBoard from "./components/JobBoard";
import Footer from "./components/Footer";
import { user, jobs } from "./data";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <ProfileSection user={user} />
      <JobBoard jobs={jobs} />
      <Footer />
    </div>
  );
}

export default App;
