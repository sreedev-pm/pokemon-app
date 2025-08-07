import { lazy } from 'react';
import './App.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Layout from './componets/Layout';
const Pokemon=lazy(()=>import('./pages/Pokemon'))
const PokemonDetails=lazy(()=>import('./pages/PokemonDetails'))
const CreatePokemon=lazy(()=>import('./pages/CreatePokemon'))
const NotFound=lazy(()=>import('./pages/NotFound'))
const Collections=lazy(()=>import('./pages/Collections'))

const router = createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[

      {
        index:true,
        element: <Pokemon/>,
      },
      {path:"collections",
        element:<Collections/>
      },
      //   {
      //   path: "/Pokemon/:id",
      //   element: <PokemonDetails/>,
      // },
      //   {
      //   path: "/create",
      //   element: <CreatePokemon/>,
      // },
        {
        path: "*",
        element: <NotFound/>,
      },
    ]
  }
]);

function App() {


  return (
    <>

      <RouterProvider router={router}>
      </RouterProvider>
    </>
  )
}

export default App
