import Error from "../Components/Error/Error";
import { createBrowserRouter } from "react-router-dom";
import Layout from "../Components/Layout/Layout";
import Home from "../Components/Main/Home";
import About from "../Components/Navlinks/About";
import AllSkills from "../Components/Navlinks/Allskills";
import AllProjects from "../Components/Navlinks/Allprojects";
import Contracts from "../Components/Navlinks/Contracts";
import Research from "../Components/Navlinks/Research";


const AppRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <Error/>,
    children: [
      {
        path: "/",
        element: <Home/>,
      },
      {
        path:"/about",
        element: <About/>,
      },
      {
        path:"/skills",
        element: <AllSkills/>,
      },
      {
        path:"/AllProjects",
        element: <AllProjects/>
      },
      {
        path:"/Contracts",
        element: <Contracts/>
      },{
        path:"/research",
        element: <Research/>

      }
    
    
    
    ],
  },
]);

export default AppRoutes;


 


