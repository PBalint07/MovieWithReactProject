import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import { Header } from './components/Header'
import { Home } from './pages/Home'
import { Movies } from './pages/Movies'
import { TvShows } from './pages/TvShows'
import { SearchMedia } from './pages/SearchMedia'
import { NotFound } from './pages/NotFound'
import { Actors } from './pages/Actors'

const myrouter=createBrowserRouter([
  {
    element:<Header/>,
    children:[
    {path:'/', element:<Home/>},
    {path:'/movies', element:<Movies/>},
    {path:'/tv', element:<TvShows/>},
    {path:'/search', element:<SearchMedia/>},
    {path:'/actors', element:<Actors/>},
    {path:'*', element:<NotFound/>}
    ]
  }
])

function App() {
  
  return <RouterProvider router={myrouter}/>
}

export default App
