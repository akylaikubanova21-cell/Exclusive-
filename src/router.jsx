import { createBrowserRouter } from 'react-router-dom';
import Home from './pages/Home/Home';
import Contact from './pages/Contact/Contact';
import Layout from './components/Layout/Layout';
import About from './pages/About/About';
import SignUp from './pages/SignUp/SignUp';
import { Link } from 'react-router-dom';
import Wishlist from './pages/Wishlist';




const myRouter = createBrowserRouter([
	{
		path:"/",
		element:<Layout/>,
    children:[
			{
				path:"",
		    element:<Home/>,
			},
			{
				path:"contact",
		    element:<Contact/>,
			},
			{
				path:"about",
		    element:<About/>,
			},
			{
				path:"signup",
		    element:<SignUp/>,
			},
			{
				path:"wishlist",
		    element:<Wishlist/>,
			},
		]
	}
])

export default myRouter