import {
 BrowserRouter,
 Routes,
 Route,
 Link
} from "react-router-dom";

import AllNotificationsPage
from "./pages/AllNotificationsPage";

import PriorityNotificationsPage
from "./pages/PriorityNotificationsPage";

function App() {
 return (
  <BrowserRouter>

   <div style={{
    padding:20,
    display:"flex",
    gap:"20px"
   }}>

    <Link to="/">
      All Notifications
    </Link>

    <Link to="/priority">
      Priority Inbox
    </Link>

   </div>

   <Routes>
    <Route
      path="/"
      element={<AllNotificationsPage />}
    />

    <Route
      path="/priority"
      element={<PriorityNotificationsPage />}
    />
   </Routes>

  </BrowserRouter>
 );
}

export default App;