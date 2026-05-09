export interface ProjectInterface {
    id: number
    name: string
    category: string
    location: string
    capacity: string
    bg: string
}

export const ProjectData: ProjectInterface[] = [
    { id: 1, name: 'Residential 5.5KVA Install', category: 'Residential', location: 'Harare', capacity: '5.5KVA', bg: 'bg-emerald-100' },
    { id: 2, name: 'School Solar System', category: 'Commercial', location: 'Bulawayo', capacity: '10KVA', bg: 'bg-green-200' },
    { id: 3, name: 'Farm Borehole Pump', category: 'Agriculture', location: 'Mashonaland', capacity: '3.2KVA', bg: 'bg-teal-100' },
    { id: 4, name: 'Office Complex Grid-Tie', category: 'Industrial', location: 'Harare CBD', capacity: '20KVA', bg: 'bg-emerald-200' },
    { id: 5, name: 'Off-Grid Hybrid Home', category: 'Residential', location: 'Chitungwiza', capacity: '8.2KVA', bg: 'bg-green-100' },
    { id: 6, name: 'Factory PV Plant', category: 'Industrial', location: 'Msasa', capacity: '50KVA', bg: 'bg-teal-200' },
    { id: 7, name: 'Hospital Backup System', category: 'Commercial', location: 'Gweru', capacity: '15KVA', bg: 'bg-emerald-300' },
    { id: 8, name: 'Rent-to-Buy Cluster', category: 'Residential', location: 'Highlands', capacity: '2.4KVA ×6', bg: 'bg-green-300' },
    { id: 9, name: 'EV Charging Station', category: 'Technology', location: 'Borrowdale', capacity: '8KVA', bg: 'bg-emerald-100' },
]
