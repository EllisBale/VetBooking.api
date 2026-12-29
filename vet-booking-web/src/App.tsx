import { BrowserRouter, Routes, Route } from "react-router-dom";
import Vet from "./pages/Vet";
import Layout from "./components/Layout";
import Owner from "./pages/Owner";
import Pet from "./pages/Pet";
import AppointmentsCalendar from "./pages/AppointmentsCalendar";
import AppointmentDetail from "./components/AppointmentDetail";
import OwnerDetails from "./pages/OwnerDetails";
import PetDetails from "./pages/PetDetails";
import VetDetails from "./pages/VetDetails";
import Home from "./pages/Home";
import VetCreate from "./pages/VetCreate";
import OwnerCreate from "./pages/OwnerCreate";
import PetCreate from "./pages/PetCreate";
import AppointmentCreate from "./pages/AppointmentCreate";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route element={<Layout />}>
          <Route path="/vets" element={<Vet />}></Route>
          <Route path="vets/:id" element={<VetDetails />}></Route>
          <Route path="/vets/create/" element={<VetCreate />}></Route>
          <Route path="/owners" element={<Owner />}></Route>
          <Route path="/owners/:id" element={<OwnerDetails />}></Route>
          <Route path="/owners/create/" element={<OwnerCreate />} ></Route>
          <Route path="/pets" element={<Pet />}></Route>
          <Route path="/pets/:id" element={<PetDetails />}></Route>
          <Route path="/pets/create/" element={<PetCreate />}></Route>
          <Route path="/appointments" element={<AppointmentsCalendar />}></Route>
          <Route path="/appointments/:id" element={<AppointmentDetail />}></Route>
          <Route path="/appointments/create/" element={<AppointmentCreate />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
     
  )
}

export default App
