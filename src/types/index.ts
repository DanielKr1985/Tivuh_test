export type PropertyStatus = 'active' | 'sold' | 'pending';

export type PropertyType =
  | 'דירה'
  | 'בית פרטי'
  | 'פנטהאוז'
  | 'קוטג'
  | 'גג'
  | 'מסחרי';

export interface Property {
  id: string;
  title: string;
  description: string | null;
  price: number;
  city: string;
  neighborhood: string | null;
  rooms: number | null;
  floor: number | null;
  size_sqm: number | null;
  property_type: PropertyType | null;
  status: PropertyStatus;
  is_featured: boolean;
  images: string[];
  created_at: string;
  updated_at: string;
}

export type PropertyInsert = Omit<Property, 'id' | 'created_at' | 'updated_at'> & {
  id?: string;
};

export interface AgentProfile {
  id: number;
  name: string;
  title: string | null;
  bio: string | null;
  phone: string | null;
  email: string | null;
  photo_url: string | null;
  years_experience: number | null;
  deals_closed: number | null;
  license_number: string | null;
}

export interface PropertyFilters {
  city?: string;
  property_type?: PropertyType;
  rooms?: number;
  min_price?: number;
  max_price?: number;
  status?: PropertyStatus;
}

export interface Database {
  public: {
    Tables: {
      properties: {
        Row: Property;
        Insert: PropertyInsert;
        Update: Partial<PropertyInsert>;
        Relationships: [];
      };
      agent_profile: {
        Row: AgentProfile;
        Insert: AgentProfile;
        Update: Partial<AgentProfile>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
