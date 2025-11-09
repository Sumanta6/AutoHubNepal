// /src/navigation/Types.ts

// Define the type for a single workshop (used in AllWorkshopScreen)
export interface Workshop {
  id: number;
  title: string;
  address: string;
  contact_phone: string;
  category: string;
  latitude: number;
  longitude: number;
  image?: string | null;
  permalink?: string;
  whatsapp?: string;
  email?: string;
  amenities?: string[];
  services?: {
    mechanical?: string[];
    electrical?: string[];
    painting?: string[];
    washing?: string[];
    tyre?: string[];
    emergency?: string[];
  };
}

// Define the full detail structure (used in WorkshopDetailScreen)
export interface FullWorkshopDetail {
  // Basic info
  id: number;
  title: string;
  content: string; // HTML content (description)
  featured_image?: string;
  address?: string;
  latitude?: number;
  longitude?: number;

  // Contact info
  contact_phone?: string;
  contact_email?: string;
  whatsapp?: string;

  // Links / map
  google_map_link?: string;
  permalink?: string;

  // Media
  gallery?: string[];

  // Services
  vehicle_services?: string[];
  mechanical_services?: string[];
  electrical_services?: string[];
  painting_services?: string[];
  washing_services?: string[];
  emergency_services?: string[];
  general_services?: string[];

  // Extras
  amenities?: string[];
  payment_methods?: string[];
  categories?: string[];

  // Opening hours
  opening_hours: {
    Monday: string;
    Tuesday: string;
    Wednesday: string;
    Thursday: string;
    Friday: string;
    Saturday: string;
    Sunday: string;
  };

  // Fallback fields for backward compatibility
  gallery_image_url?: string;
  services_html?: string;

  // Optional catch-all (for unexpected extra API keys)
  [key: string]: any;
}

// ✅ Navigation route definitions (used by React Navigation)
export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  AboutUs: undefined;
  AllWorkshop: undefined;
  WorkshopDetail: {
    workshopId: string;
    name: string;
  };
  MapSearch: undefined;
};
