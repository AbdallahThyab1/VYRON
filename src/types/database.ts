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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string
          display_name: string
          is_active: boolean
          role: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          display_name: string
          is_active?: boolean
          role: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          is_active?: boolean
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      article_categories: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          name_ar: string
          name_en: string
          slug: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name_ar: string
          name_en: string
          slug: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name_ar?: string
          name_en?: string
          slug?: string
        }
        Relationships: []
      }
      article_category_links: {
        Row: {
          article_id: string
          category_id: string
        }
        Insert: {
          article_id: string
          category_id: string
        }
        Update: {
          article_id?: string
          category_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_category_links_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_category_links_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "article_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      article_media: {
        Row: {
          article_id: string
          created_at: string
          display_order: number
          media_asset_id: string
          media_role: string
        }
        Insert: {
          article_id: string
          created_at?: string
          display_order?: number
          media_asset_id: string
          media_role?: string
        }
        Update: {
          article_id?: string
          created_at?: string
          display_order?: number
          media_asset_id?: string
          media_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "article_media_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "article_media_media_asset_id_fkey"
            columns: ["media_asset_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          article_type: string
          author_member_id: string | null
          content_ar: string | null
          content_en: string | null
          created_at: string
          created_by: string | null
          excerpt_ar: string | null
          excerpt_en: string | null
          featured_media_id: string | null
          id: string
          publication_status: string
          published_at: string | null
          slug: string
          title_ar: string
          title_en: string
          updated_at: string
        }
        Insert: {
          article_type?: string
          author_member_id?: string | null
          content_ar?: string | null
          content_en?: string | null
          created_at?: string
          created_by?: string | null
          excerpt_ar?: string | null
          excerpt_en?: string | null
          featured_media_id?: string | null
          id?: string
          publication_status?: string
          published_at?: string | null
          slug: string
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          article_type?: string
          author_member_id?: string | null
          content_ar?: string | null
          content_en?: string | null
          created_at?: string
          created_by?: string | null
          excerpt_ar?: string | null
          excerpt_en?: string | null
          featured_media_id?: string | null
          id?: string
          publication_status?: string
          published_at?: string | null
          slug?: string
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_author_member_id_fkey"
            columns: ["author_member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "articles_featured_media_id_fkey"
            columns: ["featured_media_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: Json
          entity_id: string | null
          entity_type: string
          id: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: Json
          entity_id?: string | null
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: Json
          entity_id?: string | null
          entity_type?: string
          id?: string
        }
        Relationships: []
      }
      event_media: {
        Row: {
          created_at: string
          display_order: number
          event_id: string
          media_asset_id: string
          media_role: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          event_id: string
          media_asset_id: string
          media_role?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          event_id?: string
          media_asset_id?: string
          media_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_media_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_media_media_asset_id_fkey"
            columns: ["media_asset_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      event_people: {
        Row: {
          created_at: string
          display_order: number
          event_id: string
          member_id: string
          role_ar: string | null
          role_en: string | null
          show_publicly: boolean
        }
        Insert: {
          created_at?: string
          display_order?: number
          event_id: string
          member_id: string
          role_ar?: string | null
          role_en?: string | null
          show_publicly?: boolean
        }
        Update: {
          created_at?: string
          display_order?: number
          event_id?: string
          member_id?: string
          role_ar?: string | null
          role_en?: string | null
          show_publicly?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "event_people_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_people_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      event_teams: {
        Row: {
          created_at: string
          event_id: string
          role_ar: string | null
          role_en: string | null
          team_id: string
        }
        Insert: {
          created_at?: string
          event_id: string
          role_ar?: string | null
          role_en?: string | null
          team_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          role_ar?: string | null
          role_en?: string | null
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_teams_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_teams_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          cover_media_id: string | null
          created_at: string
          created_by: string | null
          description_ar: string | null
          description_en: string | null
          ends_at: string | null
          event_type: string
          id: string
          lifecycle_status: string
          location_ar: string | null
          location_en: string | null
          publication_status: string
          registration_url: string | null
          slug: string
          starts_at: string | null
          summary_ar: string | null
          summary_en: string | null
          title_ar: string
          title_en: string
          updated_at: string
        }
        Insert: {
          cover_media_id?: string | null
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          ends_at?: string | null
          event_type?: string
          id?: string
          lifecycle_status?: string
          location_ar?: string | null
          location_en?: string | null
          publication_status?: string
          registration_url?: string | null
          slug: string
          starts_at?: string | null
          summary_ar?: string | null
          summary_en?: string | null
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          cover_media_id?: string | null
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          ends_at?: string | null
          event_type?: string
          id?: string
          lifecycle_status?: string
          location_ar?: string | null
          location_en?: string | null
          publication_status?: string
          registration_url?: string | null
          slug?: string
          starts_at?: string | null
          summary_ar?: string | null
          summary_en?: string | null
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_cover_media_id_fkey"
            columns: ["cover_media_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      media_assets: {
        Row: {
          alt_ar: string | null
          alt_en: string | null
          bucket_name: string
          caption_ar: string | null
          caption_en: string | null
          created_at: string
          file_name: string
          file_size: number
          id: string
          mime_type: string
          object_path: string
          uploaded_by: string | null
          visibility: string
        }
        Insert: {
          alt_ar?: string | null
          alt_en?: string | null
          bucket_name: string
          caption_ar?: string | null
          caption_en?: string | null
          created_at?: string
          file_name: string
          file_size: number
          id?: string
          mime_type: string
          object_path: string
          uploaded_by?: string | null
          visibility?: string
        }
        Update: {
          alt_ar?: string | null
          alt_en?: string | null
          bucket_name?: string
          caption_ar?: string | null
          caption_en?: string | null
          created_at?: string
          file_name?: string
          file_size?: number
          id?: string
          mime_type?: string
          object_path?: string
          uploaded_by?: string | null
          visibility?: string
        }
        Relationships: []
      }
      member_positions: {
        Row: {
          created_at: string
          display_order: number
          ends_on: string | null
          id: string
          member_id: string
          organization_unit_id: string
          show_publicly: boolean
          starts_on: string | null
          title_ar: string | null
          title_en: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          ends_on?: string | null
          id?: string
          member_id: string
          organization_unit_id: string
          show_publicly?: boolean
          starts_on?: string | null
          title_ar?: string | null
          title_en: string
        }
        Update: {
          created_at?: string
          display_order?: number
          ends_on?: string | null
          id?: string
          member_id?: string
          organization_unit_id?: string
          show_publicly?: boolean
          starts_on?: string | null
          title_ar?: string | null
          title_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_positions_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_positions_organization_unit_id_fkey"
            columns: ["organization_unit_id"]
            isOneToOne: false
            referencedRelation: "organization_units"
            referencedColumns: ["id"]
          },
        ]
      }
      member_private_details: {
        Row: {
          created_at: string
          email: string | null
          internal_notes: string | null
          member_id: string
          phone: string | null
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          internal_notes?: string | null
          member_id: string
          phone?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          internal_notes?: string | null
          member_id?: string
          phone?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "member_private_details_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: true
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      member_social_links: {
        Row: {
          created_at: string
          display_order: number
          id: string
          label: string | null
          member_id: string
          platform: string
          show_publicly: boolean
          url: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          label?: string | null
          member_id: string
          platform: string
          show_publicly?: boolean
          url: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          label?: string | null
          member_id?: string
          platform?: string
          show_publicly?: boolean
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_social_links_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      members: {
        Row: {
          avatar_media_id: string | null
          bio_ar: string | null
          bio_en: string | null
          created_at: string
          created_by: string | null
          display_order: number
          full_name_ar: string | null
          full_name_en: string
          headline_ar: string | null
          headline_en: string | null
          id: string
          profile_status: string
          slug: string
          updated_at: string
        }
        Insert: {
          avatar_media_id?: string | null
          bio_ar?: string | null
          bio_en?: string | null
          created_at?: string
          created_by?: string | null
          display_order?: number
          full_name_ar?: string | null
          full_name_en: string
          headline_ar?: string | null
          headline_en?: string | null
          id?: string
          profile_status?: string
          slug: string
          updated_at?: string
        }
        Update: {
          avatar_media_id?: string | null
          bio_ar?: string | null
          bio_en?: string | null
          created_at?: string
          created_by?: string | null
          display_order?: number
          full_name_ar?: string | null
          full_name_en?: string
          headline_ar?: string | null
          headline_en?: string | null
          id?: string
          profile_status?: string
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "members_avatar_media_id_fkey"
            columns: ["avatar_media_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_units: {
        Row: {
          created_at: string
          created_by: string | null
          description_ar: string | null
          description_en: string | null
          display_order: number
          id: string
          name_ar: string
          name_en: string
          parent_unit_id: string | null
          publication_status: string
          slug: string
          unit_type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          id?: string
          name_ar: string
          name_en: string
          parent_unit_id?: string | null
          publication_status?: string
          slug: string
          unit_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          id?: string
          name_ar?: string
          name_en?: string
          parent_unit_id?: string | null
          publication_status?: string
          slug?: string
          unit_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_units_parent_unit_id_fkey"
            columns: ["parent_unit_id"]
            isOneToOne: false
            referencedRelation: "organization_units"
            referencedColumns: ["id"]
          },
        ]
      }
      page_section_media: {
        Row: {
          created_at: string
          display_order: number
          media_asset_id: string
          media_role: string
          page_section_id: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          media_asset_id: string
          media_role?: string
          page_section_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          media_asset_id?: string
          media_role?: string
          page_section_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "page_section_media_media_asset_id_fkey"
            columns: ["media_asset_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "page_section_media_page_section_id_fkey"
            columns: ["page_section_id"]
            isOneToOne: false
            referencedRelation: "page_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      page_sections: {
        Row: {
          content_ar: Json
          content_en: Json
          created_at: string
          display_order: number
          id: string
          is_visible: boolean
          page_id: string
          section_key: string
          section_type: string
          settings: Json
          updated_at: string
        }
        Insert: {
          content_ar?: Json
          content_en?: Json
          created_at?: string
          display_order?: number
          id?: string
          is_visible?: boolean
          page_id: string
          section_key: string
          section_type: string
          settings?: Json
          updated_at?: string
        }
        Update: {
          content_ar?: Json
          content_en?: Json
          created_at?: string
          display_order?: number
          id?: string
          is_visible?: boolean
          page_id?: string
          section_key?: string
          section_type?: string
          settings?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "page_sections_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
        ]
      }
      pages: {
        Row: {
          created_at: string
          id: string
          meta_description_ar: string | null
          meta_description_en: string | null
          meta_title_ar: string | null
          meta_title_en: string | null
          publication_status: string
          slug: string
          title_ar: string
          title_en: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          publication_status?: string
          slug: string
          title_ar: string
          title_en: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          meta_description_ar?: string | null
          meta_description_en?: string | null
          meta_title_ar?: string | null
          meta_title_en?: string | null
          publication_status?: string
          slug?: string
          title_ar?: string
          title_en?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      project_media: {
        Row: {
          created_at: string
          display_order: number
          media_asset_id: string
          media_role: string
          project_id: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          media_asset_id: string
          media_role?: string
          project_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          media_asset_id?: string
          media_role?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_media_media_asset_id_fkey"
            columns: ["media_asset_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_media_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_members: {
        Row: {
          created_at: string
          member_id: string
          project_id: string
          role_ar: string | null
          role_en: string | null
          show_publicly: boolean
        }
        Insert: {
          created_at?: string
          member_id: string
          project_id: string
          role_ar?: string | null
          role_en?: string | null
          show_publicly?: boolean
        }
        Update: {
          created_at?: string
          member_id?: string
          project_id?: string
          role_ar?: string | null
          role_en?: string | null
          show_publicly?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "project_members_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_teams: {
        Row: {
          contribution_ar: string | null
          contribution_en: string | null
          created_at: string
          project_id: string
          team_id: string
        }
        Insert: {
          contribution_ar?: string | null
          contribution_en?: string | null
          created_at?: string
          project_id: string
          team_id: string
        }
        Update: {
          contribution_ar?: string | null
          contribution_en?: string | null
          created_at?: string
          project_id?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_teams_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_teams_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          cover_media_id: string | null
          created_at: string
          created_by: string | null
          description_ar: string | null
          description_en: string | null
          display_order: number
          ends_on: string | null
          id: string
          is_featured: boolean
          lifecycle_status: string
          owner_unit_id: string | null
          publication_status: string
          slug: string
          starts_on: string | null
          summary_ar: string | null
          summary_en: string | null
          title_ar: string
          title_en: string
          updated_at: string
        }
        Insert: {
          cover_media_id?: string | null
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          ends_on?: string | null
          id?: string
          is_featured?: boolean
          lifecycle_status?: string
          owner_unit_id?: string | null
          publication_status?: string
          slug: string
          starts_on?: string | null
          summary_ar?: string | null
          summary_en?: string | null
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          cover_media_id?: string | null
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          ends_on?: string | null
          id?: string
          is_featured?: boolean
          lifecycle_status?: string
          owner_unit_id?: string | null
          publication_status?: string
          slug?: string
          starts_on?: string | null
          summary_ar?: string | null
          summary_en?: string | null
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_cover_media_id_fkey"
            columns: ["cover_media_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_owner_unit_id_fkey"
            columns: ["owner_unit_id"]
            isOneToOne: false
            referencedRelation: "organization_units"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          is_public: boolean
          setting_key: string
          settings: Json
          updated_at: string
          updated_by: string | null
          value_ar: string | null
          value_en: string | null
        }
        Insert: {
          is_public?: boolean
          setting_key: string
          settings?: Json
          updated_at?: string
          updated_by?: string | null
          value_ar?: string | null
          value_en?: string | null
        }
        Update: {
          is_public?: boolean
          setting_key?: string
          settings?: Json
          updated_at?: string
          updated_by?: string | null
          value_ar?: string | null
          value_en?: string | null
        }
        Relationships: []
      }
      team_media: {
        Row: {
          created_at: string
          display_order: number
          media_asset_id: string
          media_role: string
          team_id: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          media_asset_id: string
          media_role?: string
          team_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          media_asset_id?: string
          media_role?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_media_media_asset_id_fkey"
            columns: ["media_asset_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_media_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          created_at: string
          display_order: number
          end_date: string | null
          id: string
          member_id: string
          role_type: string
          show_publicly: boolean
          start_date: string | null
          team_id: string
          title_ar: string | null
          title_en: string | null
        }
        Insert: {
          created_at?: string
          display_order?: number
          end_date?: string | null
          id?: string
          member_id: string
          role_type?: string
          show_publicly?: boolean
          start_date?: string | null
          team_id: string
          title_ar?: string | null
          title_en?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          end_date?: string | null
          id?: string
          member_id?: string
          role_type?: string
          show_publicly?: boolean
          start_date?: string | null
          team_id?: string
          title_ar?: string | null
          title_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_members_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_responsibilities: {
        Row: {
          created_at: string
          description_ar: string | null
          description_en: string | null
          display_order: number
          id: string
          show_publicly: boolean
          team_id: string
          title_ar: string
          title_en: string
        }
        Insert: {
          created_at?: string
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          id?: string
          show_publicly?: boolean
          team_id: string
          title_ar: string
          title_en: string
        }
        Update: {
          created_at?: string
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          id?: string
          show_publicly?: boolean
          team_id?: string
          title_ar?: string
          title_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_responsibilities_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          cover_media_id: string | null
          created_at: string
          created_by: string | null
          description_ar: string | null
          description_en: string | null
          display_order: number
          id: string
          name_ar: string
          name_en: string
          operational_status: string
          organization_unit_id: string | null
          publication_status: string
          slug: string
          updated_at: string
        }
        Insert: {
          cover_media_id?: string | null
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          id?: string
          name_ar: string
          name_en: string
          operational_status?: string
          organization_unit_id?: string | null
          publication_status?: string
          slug: string
          updated_at?: string
        }
        Update: {
          cover_media_id?: string | null
          created_at?: string
          created_by?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number
          id?: string
          name_ar?: string
          name_en?: string
          operational_status?: string
          organization_unit_id?: string | null
          publication_status?: string
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "teams_cover_media_id_fkey"
            columns: ["cover_media_id"]
            isOneToOne: false
            referencedRelation: "media_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teams_organization_unit_id_fkey"
            columns: ["organization_unit_id"]
            isOneToOne: false
            referencedRelation: "organization_units"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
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


export type PublicationStatus = 'draft' | 'published' | 'archived';
export type OperationalStatus = 'active' | 'inactive' | 'planned';
