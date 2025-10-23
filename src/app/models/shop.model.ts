export interface Shop {
  id: number | string;
  name: string;
  code?: string;
  description?: string;
  address?: string;
  phone?: string;
  email?: string;
  latitude?: number;
  longitude?: number;
  isActive?: boolean;
  createdAt?: string; // ISO date
  updatedAt?: string; // ISO date
}

// Optional helper to map server response to Shop (useful if server uses different field names)
export function mapToShop(raw: any): Shop {
  return {
    id: raw.id ?? raw._id,
    name: raw.name,
    code: raw.code,
    description: raw.description,
    address: raw.address,
    phone: raw.phone,
    email: raw.email,
    latitude: raw.latitude,
    longitude: raw.longitude,
    isActive: raw.isActive ?? raw.active,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt
  };
}