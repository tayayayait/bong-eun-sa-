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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      choice_scores: {
        Row: {
          choice_id: string
          id: string
          result_type_id: string
          score: number
        }
        Insert: {
          choice_id: string
          id?: string
          result_type_id: string
          score?: number
        }
        Update: {
          choice_id?: string
          id?: string
          result_type_id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "choice_scores_choice_id_fkey"
            columns: ["choice_id"]
            isOneToOne: false
            referencedRelation: "question_choices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "choice_scores_result_type_id_fkey"
            columns: ["result_type_id"]
            isOneToOne: false
            referencedRelation: "result_types"
            referencedColumns: ["id"]
          },
        ]
      }
      choice_translations: {
        Row: {
          choice_id: string
          choice_text: string
          id: string
          locale: string
        }
        Insert: {
          choice_id: string
          choice_text: string
          id?: string
          locale: string
        }
        Update: {
          choice_id?: string
          choice_text?: string
          id?: string
          locale?: string
        }
        Relationships: [
          {
            foreignKeyName: "choice_translations_choice_id_fkey"
            columns: ["choice_id"]
            isOneToOne: false
            referencedRelation: "question_choices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "choice_translations_locale_fkey"
            columns: ["locale"]
            isOneToOne: false
            referencedRelation: "locales"
            referencedColumns: ["code"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          admin_id: string | null
          after_data: Json | null
          before_data: Json | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: Json | null
        }
        Insert: {
          action: string
          admin_id?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: Json | null
        }
        Update: {
          action?: string
          admin_id?: string | null
          after_data?: Json | null
          before_data?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: Json | null
        }
        Relationships: []
      }
      locales: {
        Row: {
          code: string
          display_order: number
          is_active: boolean
          is_default: boolean
          name: string
          native_name: string
        }
        Insert: {
          code: string
          display_order?: number
          is_active?: boolean
          is_default?: boolean
          name: string
          native_name: string
        }
        Update: {
          code?: string
          display_order?: number
          is_active?: boolean
          is_default?: boolean
          name?: string
          native_name?: string
        }
        Relationships: []
      }
      media_assets: {
        Row: {
          created_at: string
          created_by: string | null
          height: number | null
          id: string
          mime_type: string | null
          public_url: string | null
          storage_path: string
          width: number | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          height?: number | null
          id?: string
          mime_type?: string | null
          public_url?: string | null
          storage_path: string
          width?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          height?: number | null
          id?: string
          mime_type?: string | null
          public_url?: string | null
          storage_path?: string
          width?: number | null
        }
        Relationships: []
      }
      question_choices: {
        Row: {
          choice_order: number
          created_at: string
          id: string
          question_id: string
        }
        Insert: {
          choice_order: number
          created_at?: string
          id?: string
          question_id: string
        }
        Update: {
          choice_order?: number
          created_at?: string
          id?: string
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_choices_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "survey_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      question_translations: {
        Row: {
          cta_text: string | null
          hall_description: string | null
          hall_image_alt: string | null
          hall_name: string
          id: string
          locale: string
          question_id: string
          question_text: string
        }
        Insert: {
          cta_text?: string | null
          hall_description?: string | null
          hall_image_alt?: string | null
          hall_name: string
          id?: string
          locale: string
          question_id: string
          question_text: string
        }
        Update: {
          cta_text?: string | null
          hall_description?: string | null
          hall_image_alt?: string | null
          hall_name?: string
          id?: string
          locale?: string
          question_id?: string
          question_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_translations_locale_fkey"
            columns: ["locale"]
            isOneToOne: false
            referencedRelation: "locales"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "question_translations_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "survey_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      result_type_translations: {
        Row: {
          detailed_description: string | null
          id: string
          locale: string
          name: string
          recommended_halls: string | null
          result_type_id: string
          share_text: string | null
          short_summary: string | null
        }
        Insert: {
          detailed_description?: string | null
          id?: string
          locale: string
          name: string
          recommended_halls?: string | null
          result_type_id: string
          share_text?: string | null
          short_summary?: string | null
        }
        Update: {
          detailed_description?: string | null
          id?: string
          locale?: string
          name?: string
          recommended_halls?: string | null
          result_type_id?: string
          share_text?: string | null
          short_summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "result_type_translations_locale_fkey"
            columns: ["locale"]
            isOneToOne: false
            referencedRelation: "locales"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "result_type_translations_result_type_id_fkey"
            columns: ["result_type_id"]
            isOneToOne: false
            referencedRelation: "result_types"
            referencedColumns: ["id"]
          },
        ]
      }
      result_types: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          priority: number
          result_image_url: string | null
          share_image_url: string | null
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number
          result_image_url?: string | null
          share_image_url?: string | null
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number
          result_image_url?: string | null
          share_image_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      shortcut_link_translations: {
        Row: {
          description: string | null
          id: string
          label: string
          locale: string
          shortcut_link_id: string
        }
        Insert: {
          description?: string | null
          id?: string
          label: string
          locale: string
          shortcut_link_id: string
        }
        Update: {
          description?: string | null
          id?: string
          label?: string
          locale?: string
          shortcut_link_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shortcut_link_translations_locale_fkey"
            columns: ["locale"]
            isOneToOne: false
            referencedRelation: "locales"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "shortcut_link_translations_shortcut_link_id_fkey"
            columns: ["shortcut_link_id"]
            isOneToOne: false
            referencedRelation: "shortcut_links"
            referencedColumns: ["id"]
          },
        ]
      }
      shortcut_links: {
        Row: {
          created_at: string
          display_order: number
          icon: string | null
          id: string
          is_active: boolean
          open_mode: string
          updated_at: string
          url: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          icon?: string | null
          id?: string
          is_active?: boolean
          open_mode?: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          icon?: string | null
          id?: string
          is_active?: boolean
          open_mode?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      submission_answers: {
        Row: {
          answered_at: string
          choice_id: string
          id: string
          question_id: string
          submission_id: string
        }
        Insert: {
          answered_at?: string
          choice_id: string
          id?: string
          question_id: string
          submission_id: string
        }
        Update: {
          answered_at?: string
          choice_id?: string
          id?: string
          question_id?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "submission_answers_choice_id_fkey"
            columns: ["choice_id"]
            isOneToOne: false
            referencedRelation: "question_choices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submission_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "survey_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submission_answers_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      submission_profile: {
        Row: {
          age_band: string | null
          consent_marketing: boolean
          consent_personal: boolean
          consent_third_party: boolean
          created_at: string
          display_name: string | null
          gender_enc: string | null
          gender_code: string | null
          name_enc: string | null
          nationality_enc: string | null
          nationality_code: string | null
          retention_until: string
          submission_id: string
          age_enc: string | null
        }
        Insert: {
          age_band?: string | null
          consent_marketing?: boolean
          consent_personal?: boolean
          consent_third_party?: boolean
          created_at?: string
          display_name?: string | null
          gender_enc?: string | null
          gender_code?: string | null
          name_enc?: string | null
          nationality_enc?: string | null
          nationality_code?: string | null
          retention_until?: string
          submission_id: string
          age_enc?: string | null
        }
        Update: {
          age_band?: string | null
          consent_marketing?: boolean
          consent_personal?: boolean
          consent_third_party?: boolean
          created_at?: string
          display_name?: string | null
          gender_enc?: string | null
          gender_code?: string | null
          name_enc?: string | null
          nationality_enc?: string | null
          nationality_code?: string | null
          retention_until?: string
          submission_id?: string
          age_enc?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "submission_profile_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: true
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      submissions: {
        Row: {
          completed_at: string | null
          created_at: string
          duration_seconds: number | null
          id: string
          locale: string
          result_type_id: string | null
          score_snapshot: Json | null
          started_at: string
          status: Database["public"]["Enums"]["submission_status"]
          survey_version_id: string | null
          token: string
          updated_at: string
          user_agent: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          locale: string
          result_type_id?: string | null
          score_snapshot?: Json | null
          started_at?: string
          status?: Database["public"]["Enums"]["submission_status"]
          survey_version_id?: string | null
          token: string
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          locale?: string
          result_type_id?: string | null
          score_snapshot?: Json | null
          started_at?: string
          status?: Database["public"]["Enums"]["submission_status"]
          survey_version_id?: string | null
          token?: string
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "submissions_locale_fkey"
            columns: ["locale"]
            isOneToOne: false
            referencedRelation: "locales"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "submissions_result_type_id_fkey"
            columns: ["result_type_id"]
            isOneToOne: false
            referencedRelation: "result_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_survey_version_id_fkey"
            columns: ["survey_version_id"]
            isOneToOne: false
            referencedRelation: "survey_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_questions: {
        Row: {
          created_at: string
          hall_image_url: string | null
          id: string
          is_published: boolean
          map_image_url: string | null
          question_order: number
          survey_version_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          hall_image_url?: string | null
          id?: string
          is_published?: boolean
          map_image_url?: string | null
          question_order: number
          survey_version_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          hall_image_url?: string | null
          id?: string
          is_published?: boolean
          map_image_url?: string | null
          question_order?: number
          survey_version_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_questions_survey_version_id_fkey"
            columns: ["survey_version_id"]
            isOneToOne: false
            referencedRelation: "survey_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_versions: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          version_name: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          version_name: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          version_name?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "user"
        | "super_admin"
        | "content_manager"
        | "analyst"
      submission_status: "in_progress" | "completed" | "abandoned"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "user", "super_admin", "content_manager", "analyst"],
      submission_status: ["in_progress", "completed", "abandoned"],
    },
  },
} as const
