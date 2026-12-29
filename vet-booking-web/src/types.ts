
export interface DashboardResponse {

    kpis: DashBoardKpis;
    todaysAppointments: DashBoardAppointmentItem[];
    vetsOnDuty: VetOnDuty[];

}


export interface DashBoardKpis {
    totalAppointmentsToday: number;
    remainingAppointments: number;
    checkInCount: number;
    vetsOnDutyCount: number;
}


export interface DashBoardAppointmentItem {
    id: number;
    startUtc: string;
    endUtc: string;
    status: string;
    examRoom: string | null;
    petId: number;
    petName: string;
    vetName: string;
    appointmentTypeName: string;
}



export interface VetOnDuty {
    vetId: number;
    vetName: string;
    startUtc: string;
    endUtc: string;
}



export interface VetResponse {
    id: number;
    name: string;
    specialisation: string;
    email: string;
    phoneNumber: string;
}


export interface VetDetailsReponse {
    id: number;
    name: string;
    specialisation: string;
    email: string;
    phoneNumber: string;

    appointments: {
        id: number;
        startUtc: string;
        endUtc: string;
        status: string;
        appointmentTypeName: string;
        petName: string;
        ownerName: string;
        vetName: string;
        examRoom: string | null;
    }[];
}


export interface OwnerResponse {
    id: number;
    name: string;
    email: string;
    address: string;
    phoneNumber: string;
    isActive: boolean;
    petCount: number;
}

export interface PetResponse {
    id: number;
    name: string;
    species: string;
    breed: string;
    dateOfBirth: string;
    isDeceased: boolean;
    ownerId: number;
    ownerName: string;
}


export interface PetDetailsResponse {
    id: number;
    name: string;
    species: string;
    breed: string;
    dateOfBirth: string;
    isDeceased: boolean;
    deceasedDate: string | null;
    weightKg: string | null;
    gender: string | null;
    isNeutered: boolean;
    colourAndMarkings: string | null;
    microchipNumber: string;
    allergies: string | null; 
    handlingNotes: string | null;
    medicalNotes: string | null;
    insuranceProvider: string | null;
    policyNumber: string | null;
    ownerId: number | null;
    owner: {
        id: number;
        name: string;
        email: string;
        address: string;
        phoneNumber: string;

    } | null

    appointments: {
        id: number;
        startUtc: string;
        status: string;
        appointmentTypeName: string;
        vetName: string;
    }[];
}


export interface AppointmentSummaryResponse {
    id: number;
    startUtc: string;
    endUtc: string;
    status: string;
    appointmentType: {
        id: number;
        name: string;
        durationInMinutes: number;
        price: number;
    };
    pet: {
        id: number;
        name: string;
    };
    ownerName: string;
    vetName: string;
    examRoom: string;
}



export interface AppointmentDetailsResponse {
    id: number;
    startUtc: string;
    endUtc: string;
    status: string;
    notes: string | null;
    examRoom: string;
    appointmentType: {
        id: number;
        name: string;
        durationInMinutes: number;
        price: number;
    }
    pet: {
        id: number;
        name: string;
        species: string;
        breed: string;
        dateOfBirth: string;
        isDeceased: boolean;
        deceasedDate: string;
        ownerId: number;
    }

    vet: {
        id: number;
        name: string;
        specialisation: string;
        email: string;
        phoneNumber: string;
    }

    ownerId: number;
    ownerName: string;
    ownerPhoneNumber: string;
    ownerEmail: string;

}



export interface OwnerDetailsReponse {
    id: number;
    name: string;
    email: string;
    address: string;
    phoneNumber: string;
    isActive: boolean;
    petCount: string;

    pets: {
        id: number;
        name: string;
        breed: string;
    }[];

    appointments: {
        id: number;
        startUtc: string;
        petName: string;
        appointmentTypeName: string;
    }[];
}


export interface WorkingHoursResponse {
    dayOfWeek: string;
    startTime: string;
    endTime: string;
}


export interface VetFormCreateRequest {
    name: string;
    specialisation: string;
    email: string;
    phonenumber: string;
}


export interface OwnerFormRequest {
    name: string;
    email: string;
    address: string;
    phoneNumber: string;
    isActive: boolean;
}


export interface PetFormRequest {

    name: string;
    species: string;
    breed: string;
    dateOfBirth: string;
    isDeceased: boolean;
    deceasedDate?: string | null;
    weightKg?: string | null;
    gender?: string;
    isNeutered: boolean;
    colourAndMarkings?: string;
    microchipNumber?: string | null;
    allergies?: string;
    handlingNotes?: string;
    medicalNotes?: string;
    insuranceProvider?: string;
    policyNumber?: string;
    ownerId?: number | null;
}

export interface AppointmentFormRequest {
    startUtc: string;
    endUtc: string;
    status: number;
    notes?: string;
    examRoom?: string;
    petId?: number;
    vetId?: number;
    appointmentTypeId?: number;
}