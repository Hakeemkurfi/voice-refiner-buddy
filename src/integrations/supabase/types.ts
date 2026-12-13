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
      burst_frames: {
        Row: {
          burst_id: string
          byte_size: number | null
          created_at: string
          id: string
          image_b64: string
          seq: number
          sharpness: number | null
        }
        ComputedFields: never
        Insert: {
          burst_id: string
          byte_size?: number | null
          created_at?: string
          id?: string
          image_b64: string
          seq: number
          sharpness?: number | null
        }
        Update: {
          burst_id?: string
          byte_size?: number | null
          created_at?: string
          id?: string
          image_b64?: string
          seq?: number
          sharpness?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "burst_frames_burst_id_fkey"
            columns: ["burst_id"]
            isOneToOne: false
            referencedRelation: "bursts"
            referencedColumns: ["id"]
          },
        ]
      }
      bursts: {
        Row: {
          created_at: string
          device_id: string | null
          frame_count: number
          id: string
          picked_seqs: number[]
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id?: string | null
          frame_count?: number
          id?: string
          picked_seqs?: number[]
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          device_id?: string | null
          frame_count?: number
          id?: string
          picked_seqs?: number[]
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      events: {
        Row: {
          created_at: string
          device_id: string | null
          id: string
          image_b64: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id?: string | null
          id?: string
          image_b64?: string | null
          type: string
        }
        Update: {
          created_at?: string
          device_id?: string | null
          id?: string
          image_b64?: string | null
          type?: string
        }
        Relationships: []
      }
      neuro_state: {
        Row: {
          bulb: boolean
          client_name: string
          device_id: string | null
          eeg: NonNullable<Json>
          emotion: string
          id: string
          intensity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bulb?: boolean
          client_name?: string
          device_id?: string | null
          eeg?: NonNullable<Json>
          emotion?: string
          id: string
          intensity?: number
          updated_at?: string
        }
        Update: {
          bulb?: boolean
          client_name?: string
          device_id?: string | null
          eeg?: NonNullable<Json>
          emotion?: string
          id?: string
          intensity?: number
          updated_at?: string
        }
        Relationships: []
      }
      pi_answers: {
        Row: {
          boot_session_id: string | null
          capture_sequence: number
          capture_token: string
          created_at: string
          device_id: string
          error: string | null
          event_cursor: number
          question_id: string
          revision: number
          sections: NonNullable<Json>
          status: string
          title: string | null
          updated_at: string
          voice: string | null
        }
        ComputedFields: never
        Insert: {
          boot_session_id?: string | null
          capture_sequence: number
          capture_token: string
          created_at?: string
          device_id: string
          error?: string | null
          event_cursor?: number
          question_id?: string
          revision?: number
          sections?: NonNullable<Json>
          status?: string
          title?: string | null
          updated_at?: string
          voice?: string | null
        }
        Update: {
          boot_session_id?: string | null
          capture_sequence?: number
          capture_token?: string
          created_at?: string
          device_id?: string
          error?: string | null
          event_cursor?: number
          question_id?: string
          revision?: number
          sections?: NonNullable<Json>
          status?: string
          title?: string | null
          updated_at?: string
          voice?: string | null
        }
        Relationships: []
      }
      pi_commands: {
        Row: {
          action: string
          created_at: string
          device_id: string
          id: number
          question_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          device_id: string
          id?: number
          question_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          device_id?: string
          id?: number
          question_id?: string | null
        }
        Relationships: []
      }
      pi_devices: {
        Row: {
          capture_seq: number
          context: string
          created_at: string
          device_id: string
          paired_at: string | null
          pi_pending: number
          pi_seen_at: string | null
          token_hash: string | null
        }
        ComputedFields: never
        Insert: {
          capture_seq?: number
          context?: string
          created_at?: string
          device_id: string
          paired_at?: string | null
          pi_pending?: number
          pi_seen_at?: string | null
          token_hash?: string | null
        }
        Update: {
          capture_seq?: number
          context?: string
          created_at?: string
          device_id?: string
          paired_at?: string | null
          pi_pending?: number
          pi_seen_at?: string | null
          token_hash?: string | null
        }
        Relationships: []
      }
      pi_job_items: {
        Row: {
          attempts: number
          error: string | null
          id: number
          job_id: number
          kind: string
          label: string
          page: number
          pages: number[]
          question: string
          seq: number
          started_at: string | null
          status: string
          steps: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          error?: string | null
          id?: number
          job_id: number
          kind: string
          label?: string
          page: number
          pages?: number[]
          question?: string
          seq: number
          started_at?: string | null
          status?: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          attempts?: number
          error?: string | null
          id?: number
          job_id?: number
          kind?: string
          label?: string
          page?: number
          pages?: number[]
          question?: string
          seq?: number
          started_at?: string | null
          status?: string
          steps?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pi_job_items_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "pi_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      pi_jobs: {
        Row: {
          base_url: string
          batch: string | null
          context: string
          created_at: string
          cursor: number
          device_id: string
          id: number
          pages: number
          photo_ids: number[]
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_url: string
          batch?: string | null
          context?: string
          created_at?: string
          cursor?: number
          device_id: string
          id?: number
          pages: number
          photo_ids: number[]
          status?: string
          updated_at?: string
        }
        Update: {
          base_url?: string
          batch?: string | null
          context?: string
          created_at?: string
          cursor?: number
          device_id?: string
          id?: number
          pages?: number
          photo_ids?: number[]
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      pi_pair_codes: {
        Row: {
          code_hash: string
          created_at: string
          device_id: string
          expires_at: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          created_at?: string
          device_id: string
          expires_at: string
        }
        Update: {
          code_hash?: string
          created_at?: string
          device_id?: string
          expires_at?: string
        }
        Relationships: []
      }
      pi_photos: {
        Row: {
          bytes: number
          client_id: string | null
          created_at: string
          device_id: string
          id: number
          path: string
        }
        ComputedFields: never
        Insert: {
          bytes: number
          client_id?: string | null
          created_at?: string
          device_id: string
          id?: number
          path: string
        }
        Update: {
          bytes?: number
          client_id?: string | null
          created_at?: string
          device_id?: string
          id?: number
          path?: string
        }
        Relationships: []
      }
      pi_step_key: {
        Row: {
          id: number
          secret: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          secret?: string
        }
        Update: {
          id?: number
          secret?: string
        }
        Relationships: []
      }
      resource_chunks: {
        Row: {
          chunk_index: number
          content: string
          created_at: string
          embedding: string | null
          id: string
          page: number | null
          resource_id: string
          section: string | null
          tsv: unknown
        }
        ComputedFields: never
        Insert: {
          chunk_index: number
          content: string
          created_at?: string
          embedding?: string | null
          id?: string
          page?: number | null
          resource_id: string
          section?: string | null
          tsv?: never
        }
        Update: {
          chunk_index?: number
          content?: string
          created_at?: string
          embedding?: string | null
          id?: string
          page?: number | null
          resource_id?: string
          section?: string | null
          tsv?: never
        }
        Relationships: [
          {
            foreignKeyName: "resource_chunks_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      resources: {
        Row: {
          char_count: number
          chunk_count: number
          course: string | null
          created_at: string
          doc_type: string | null
          id: string
          page_count: number
          semester: string | null
          source_filename: string | null
          status: string
          subject: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          char_count?: number
          chunk_count?: number
          course?: string | null
          created_at?: string
          doc_type?: string | null
          id?: string
          page_count?: number
          semester?: string | null
          source_filename?: string | null
          status?: string
          subject?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          char_count?: number
          chunk_count?: number
          course?: string | null
          created_at?: string
          doc_type?: string | null
          id?: string
          page_count?: number
          semester?: string | null
          source_filename?: string | null
          status?: string
          subject?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      match_resource_chunks: {
        Args: {
          filter_course?: string
          match_count?: number
          min_similarity?: number
          query_embedding: string
        }
        Returns: {
          chunk_id: string
          chunk_index: number
          content: string
          course: string
          page: number
          resource_id: string
          section: string
          similarity: number
          subject: string
          title: string
        }[]
      }
      pi_next_capture: { Args: { _device: string }; Returns: number }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
