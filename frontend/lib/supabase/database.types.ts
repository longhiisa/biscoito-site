export type Database = {
  public: {
    Tables: {
      admin_email_allowlist: {
        Row: { email: string; created_at: string };
        Insert: { email: string; created_at?: string };
        Update: { email?: string; created_at?: string };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          nome: string;
          cargo: string;
          role: "admin" | "usuario";
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          nome: string;
          cargo?: string;
          role?: "admin" | "usuario";
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          nome?: string;
          cargo?: string;
          role?: "admin" | "usuario";
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Perfil = Database["public"]["Tables"]["profiles"]["Row"];
