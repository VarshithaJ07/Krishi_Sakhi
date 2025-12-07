// Karnataka districts with their latitude and longitude coordinates
export interface District {
  name: string
  lat: number
  lng: number
  region: string
}

export const karnatakaDistricts: District[] = [
  // North Karnataka
  { name: "Belagavi", lat: 15.8497, lng: 75.6499, region: "North" },
  { name: "Ballari", lat: 15.2993, lng: 76.9197, region: "North" },
  { name: "Bijapur", lat: 16.8286, lng: 75.7087, region: "North" },
  { name: "Kalaburagi", lat: 17.3373, lng: 76.8343, region: "North" },
  { name: "Raichur", lat: 16.2062, lng: 77.3569, region: "North" },
  { name: "Vikarabad", lat: 17.3376, lng: 77.2504, region: "North" },
  
  // Central Karnataka
  { name: "Bengaluru Urban", lat: 12.9716, lng: 77.5946, region: "Central" },
  { name: "Bengaluru Rural", lat: 13.2298, lng: 77.6355, region: "Central" },
  { name: "Chikballapur", lat: 13.4269, lng: 77.7275, region: "Central" },
  { name: "Kolar", lat: 13.1408, lng: 78.1273, region: "Central" },
  { name: "Tumkur", lat: 13.2167, lng: 77.1167, region: "Central" },
  { name: "Chikkamagaluru", lat: 13.3119, lng: 75.7789, region: "Central" },
  
  // South Karnataka
  { name: "Mysuru", lat: 12.2958, lng: 76.6394, region: "South" },
  { name: "Mandya", lat: 12.5304, lng: 76.8875, region: "South" },
  { name: "Chamarajanagar", lat: 11.9273, lng: 77.0471, region: "South" },
  { name: "Hassan", lat: 13.0033, lng: 75.9247, region: "South" },
  { name: "Kodagu", lat: 12.3381, lng: 75.7244, region: "South" },
  
  // Coastal Karnataka
  { name: "Uttara Kannada", lat: 14.4459, lng: 74.8754, region: "Coastal" },
  { name: "Dakshina Kannada", lat: 13.3345, lng: 74.9413, region: "Coastal" },
  { name: "Udupi", lat: 13.3404, lng: 74.7421, region: "Coastal" },
  
  // Northwest Karnataka
  { name: "Haveri", lat: 14.7989, lng: 75.3850, region: "Northwest" },
  { name: "Gadag", lat: 15.4151, lng: 75.3395, region: "Northwest" },
  { name: "Koppal", lat: 15.3447, lng: 76.1527, region: "Northwest" },
  { name: "Shivamogga", lat: 13.7339, lng: 75.5683, region: "Northwest" },
  { name: "Davanagere", lat: 14.4644, lng: 75.9228, region: "Northwest" },
]

export function getDistrictByName(name: string): District | undefined {
  return karnatakaDistricts.find(
    (district) => district.name.toLowerCase() === name.toLowerCase()
  )
}

export function getAllDistricts(): District[] {
  return karnatakaDistricts
}

// Default district (Bangalore)
export const defaultDistrict = karnatakaDistricts[6] // Bengaluru Urban
