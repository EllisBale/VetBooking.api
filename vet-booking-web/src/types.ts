export interface VetResponse {
    id: number;
    name: string;
    specialisation: string;
    email: string;
    phoneNumber: string;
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
    deceasedDate: string;
    owner: OwnerResponse;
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



export interface AppointmentDetailResponse {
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



export interface OwnerDetailReponse {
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