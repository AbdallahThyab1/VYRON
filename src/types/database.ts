export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type PublicationStatus = 'draft' | 'published' | 'archived';
export type OperationalStatus = 'active' | 'inactive' | 'planned';

export interface Database {
  public: {
    Tables: {
      organization_units: {
        Row: {
          id: string;
          slug: string;
          name_en: string;
          name_ar: string;
          description_en: string | null;
          description_ar: string | null;
          publication_status: PublicationStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name_en: string;
          name_ar: string;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name_en?: string;
          name_ar?: string;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      teams: {
        Row: {
          id: string;
          slug: string;
          name_en: string;
          name_ar: string;
          description_en: string | null;
          description_ar: string | null;
          publication_status: PublicationStatus;
          operational_status: OperationalStatus;
          organization_unit_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name_en: string;
          name_ar: string;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          operational_status?: OperationalStatus;
          organization_unit_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name_en?: string;
          name_ar?: string;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          operational_status?: OperationalStatus;
          organization_unit_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      team_responsibilities: {
        Row: {
          id: string;
          team_id: string;
          title_en: string;
          title_ar: string;
          description_en: string | null;
          description_ar: string | null;
          display_order: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          team_id: string;
          title_en: string;
          title_ar: string;
          description_en?: string | null;
          description_ar?: string | null;
          display_order?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          team_id?: string;
          title_en?: string;
          title_ar?: string;
          description_en?: string | null;
          description_ar?: string | null;
          display_order?: number | null;
          created_at?: string;
        };
      };
      members: {
        Row: {
          id: string;
          slug: string | null;
          full_name_en: string;
          full_name_ar: string;
          bio_en: string | null;
          bio_ar: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug?: string | null;
          full_name_en: string;
          full_name_ar: string;
          bio_en?: string | null;
          bio_ar?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string | null;
          full_name_en?: string;
          full_name_ar?: string;
          bio_en?: string | null;
          bio_ar?: string | null;
          created_at?: string;
        };
      };
      team_members: {
        Row: {
          id: string;
          team_id: string;
          member_id: string;
        };
        Insert: {
          id?: string;
          team_id: string;
          member_id: string;
        };
        Update: {
          id?: string;
          team_id?: string;
          member_id?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          slug: string;
          title_en: string;
          title_ar: string;
          summary_en: string | null;
          summary_ar: string | null;
          description_en: string | null;
          description_ar: string | null;
          publication_status: PublicationStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title_en: string;
          title_ar: string;
          summary_en?: string | null;
          summary_ar?: string | null;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title_en?: string;
          title_ar?: string;
          summary_en?: string | null;
          summary_ar?: string | null;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      events: {
        Row: {
          id: string;
          slug: string;
          title_en: string;
          title_ar: string;
          summary_en: string | null;
          summary_ar: string | null;
          description_en: string | null;
          description_ar: string | null;
          publication_status: PublicationStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title_en: string;
          title_ar: string;
          summary_en?: string | null;
          summary_ar?: string | null;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title_en?: string;
          title_ar?: string;
          summary_en?: string | null;
          summary_ar?: string | null;
          description_en?: string | null;
          description_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      articles: {
        Row: {
          id: string;
          slug: string;
          title_en: string;
          title_ar: string;
          content_en: string | null;
          content_ar: string | null;
          publication_status: PublicationStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title_en: string;
          title_ar: string;
          content_en?: string | null;
          content_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title_en?: string;
          title_ar?: string;
          content_en?: string | null;
          content_ar?: string | null;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      media_assets: {
        Row: {
          id: string;
          file_name: string;
          mime_type: string;
          caption_en: string | null;
          caption_ar: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          file_name: string;
          mime_type: string;
          caption_en?: string | null;
          caption_ar?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          file_name?: string;
          mime_type?: string;
          caption_en?: string | null;
          caption_ar?: string | null;
          created_at?: string;
        };
      };
      pages: {
        Row: {
          id: string;
          slug: string;
          title_en: string;
          title_ar: string;
          publication_status: PublicationStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title_en: string;
          title_ar: string;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title_en?: string;
          title_ar?: string;
          publication_status?: PublicationStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      page_sections: {
        Row: {
          id: string;
          page_id: string;
          section_key: string;
          section_type: string | null;
          content_en: string | null;
          content_ar: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          page_id: string;
          section_key: string;
          section_type?: string | null;
          content_en?: string | null;
          content_ar?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          page_id?: string;
          section_key?: string;
          section_type?: string | null;
          content_en?: string | null;
          content_ar?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
