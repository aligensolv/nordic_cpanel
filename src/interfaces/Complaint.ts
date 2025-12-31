import ParkingLocation from "./ParkingLocation"

interface Complaint {
    _id: string
    type: string
    description: string
    country: string
    email: string
    plate_number: string
    national_id: string
    phone_number: string
    created_at: string
    status: string
    location: ParkingLocation
}

export default Complaint