import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Home from "./pages/Home";
import Series from "./pages/Series";
import MyList from "./pages/MyList";
import Profile from "./pages/Profile";
import Subscription from "./pages/Subscription";
import Payment from "./pages/Payment";

function App() {
	return (
		<Routes>
			<Route path="/" element={<Signin />} />
			<Route path="/signup" element={<Signup />} />
			<Route path="/signin" element={<Signin />} />
			<Route path="/home" element={<Home />} />
			<Route path="/series" element={<Series />} />
			<Route path="/mylist" element={<MyList />} />
			<Route path="/profile" element={<Profile />} />
			<Route path="/subscription" element={<Subscription />} />
			<Route path="/payment" element={<Payment />} />
			<Route path="/payment/:plan" element={<Payment />} />
		</Routes>
	);
}

export default App;
