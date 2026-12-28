export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          address_line: string
          city: string
          created_at: string
          id: string
          label: string
          phone: string
          recipient: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address_line: string
          city: string
          created_at?: string
          id?: string
          label?: string
          phone?: string
          recipient: string
          user_id: string
        }
        Update: {
          address_line?: string
          city?: string
          created_at?: string
          id?: string
          label?: string
          phone?: string
          recipient?: string
          user_id?: string
        }
        Relationships: []
      }
      batch_responses: {
        Row: {
          accepted: boolean
          created_at: string
          estimated_rate: string
          grade: string
          id: string
          product_line: string
          user_id: string
          variety: string
        }
        ComputedFields: never
        Insert: {
          accepted: boolean
          created_at?: string
          estimated_rate: string
          grade: string
          id?: string
          product_line: string
          user_id: string
          variety: string
        }
        Update: {
          accepted?: boolean
          created_at?: string
          estimated_rate?: string
          grade?: string
          id?: string
          product_line?: string
          user_id?: string
          variety?: string
        }
        Relationships: []
      }
      catalog_products: {
        Row: {
          id: string
          name_ar: string
          name_en: string
          price_omr: number
        }
        ComputedFields: never
        Insert: {
          id: string
          name_ar: string
          name_en: string
          price_omr: number
        }
        Update: {
          id?: string
          name_ar?: string
          name_en?: string
          price_omr?: number
        }
        Relationships: []
      }
      credit_accounts: {
        Row: {
          balance: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          user_id: string
        }
        Update: {
          balance?: number
          user_id?: string
        }
        Relationships: []
      }
      credit_ledger: {
        Row: {
          amount: number
          created_at: string
          id: string
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          reason: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: []
      }
      farmer_sales: {
        Row: {
          batch_response_id: string
          created_at: string
          earnings_omr: number
          id: string
          output: string
          status: string
          user_id: string
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          batch_response_id: string
          created_at?: string
          earnings_omr?: number
          id?: string
          output: string
          status?: string
          user_id: string
          weight_kg?: number | null
        }
        Update: {
          batch_response_id?: string
          created_at?: string
          earnings_omr?: number
          id?: string
          output?: string
          status?: string
          user_id?: string
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "farmer_sales_batch_response_id_fkey"
            columns: ["batch_response_id"]
            isOneToOne: true
            referencedRelation: "batch_responses"
            referencedColumns: ["id"]
          },
        ]
      }
      farmer_verifications: {
        Row: {
          created_at: string
          document_type: string
          file_path: string
          holder_name: string
          id: string
          registration_number: string
          review_note: string | null
          reviewed_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type: string
          file_path: string
          holder_name: string
          id?: string
          registration_number: string
          review_note?: string | null
          reviewed_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          document_type?: string
          file_path?: string
          holder_name?: string
          id?: string
          registration_number?: string
          review_note?: string | null
          reviewed_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      farms: {
        Row: {
          created_at: string
          details: string | null
          id: string
          latitude: number | null
          longitude: number | null
          name: string
          user_id: string
          varieties: string[]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name: string
          user_id: string
          varieties?: string[]
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          name?: string
          user_id?: string
          varieties?: string[]
        }
        Relationships: []
      }
      orders: {
        Row: {
          address_id: string | null
          created_at: string
          credits_used: number
          id: string
          items: NonNullable<Json>
          payment_method: string
          status: string
          total_omr: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address_id?: string | null
          created_at?: string
          credits_used?: number
          id?: string
          items: NonNullable<Json>
          payment_method: string
          status?: string
          total_omr: number
          user_id: string
        }
        Update: {
          address_id?: string | null
          created_at?: string
          credits_used?: number
          id?: string
          items?: NonNullable<Json>
          payment_method?: string
          status?: string
          total_omr?: number
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string
          id: string
          phone?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          phone?: string
        }
        Relationships: []
      }
      seed_codes: {
        Row: {
          code: string
          issued_at: string
          redeemed_at: string | null
          redeemed_by: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          issued_at?: string
          redeemed_at?: string | null
          redeemed_by?: string | null
        }
        Update: {
          code?: string
          issued_at?: string
          redeemed_at?: string | null
          redeemed_by?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      credit_checkout: {
        Args: { _address_id: string; _product_id: string; _quantity: number }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      issue_seed_code: { Args: { _code: string }; Returns: undefined }
      redeem_seed_code: { Args: { _code: string }; Returns: number }
      review_farmer_document: {
        Args: { _approve: boolean; _id: string; _note: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "verified_farmer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "verified_farmer"],
    },
  },
} as const
