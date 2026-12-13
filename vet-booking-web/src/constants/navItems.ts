import houseSvg from "../assets/housesvg.svg";
import vetSvg from "../assets/vetsvg.svg";
import ownerSvg from "../assets/ownersvg.svg";
import petSvg from "../assets/petsvg.svg";
import appointmentSvg from "../assets/appointmentsvg.svg";


export interface NavItems {
    label: string;
    path: string;
    icon: string;
}

export const navItems: NavItems[] = [
    { label: "Home", path: "/", icon: houseSvg},
    { label: "Vets", path: "/vets", icon: vetSvg },
    { label: "Owners", path: "/owners", icon: ownerSvg},
    { label: "Pets", path: "/pets", icon: petSvg},
    { label: "Appointments", path: "/appointments", icon: appointmentSvg},
];

