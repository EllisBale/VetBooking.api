import { useEffect, useState } from "react";
import { getJson } from "../api";
import type { AppointmentSummaryResponse } from "../types";

import FullCalendar from "@fullcalendar/react";
import listPlugin from "@fullcalendar/react/list";
import themePlugin from "@fullcalendar/react/themes/monarch";


import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/purple.css";

export default  function CalendarDay () {

        const [appointment, setAppointment] = useState<any[]>([]);
        const [error, setError] = useState<string | null>(null);

    
        useEffect(() => {
            async function fetchAppointments() {
    
                try {
                    const data = await getJson<AppointmentSummaryResponse[]>("/appointment");
    
                    const formattedEvents = data.map(app => ( {
                        id: app.id,
                        title: `Vet Visit: ${app.pet.name} (${app.appointmentType.name})`,
                        start: app.startUtc,
                        end: app.endUtc,
    
                        extendedProps: {
                            id: app.id,
                            petName: app.pet.name,
                            typeName: app.appointmentType.name,
                            room: app.examRoom,
                            owner: app.ownerName,
                            vetName: app.vetName,
                            status: app.status,
                            price: app.appointmentType.price
                        }
                    }));
    
                    setAppointment(formattedEvents);
                }
                catch (e: any) {
                    setError(e.message);
                }
            }
    
            fetchAppointments();
        }, []);
    

        if (error) return <div>{error}</div>
    return (
        <div className="[&_[data-date]]:hidden">

           <FullCalendar
                plugins={[themePlugin, listPlugin]}
                initialView="list"
                dayHeaders={false}
                listDayFormat={false}
                weekends={true}
                borderless={true}
                borderlessBottom={false}
                headerToolbar={{
                    center: "title",
                }}
                events={appointment || []}
                eventContent={(eventInfo) => (
                    <div className="flex items-center ">
                        <span>{eventInfo.timeText}</span>
                        <span>{eventInfo.event.title}</span>
                    </div>
                )}
            />
        </div>
    )   

}