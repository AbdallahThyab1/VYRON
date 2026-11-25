'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { type PublicationStatus } from '@/types/database';

export async function signOutAction() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

export async function toggleTeamPublication(teamId: string, currentStatus: PublicationStatus) {
  const supabase = createClient();

  // Verify authenticated user
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'Unauthorized' };
  }

  const nextStatus: PublicationStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await supabase
    .from('teams')
    .update({
      publication_status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq('id', teamId);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/admin/teams');
  revalidatePath('/en/club');
  revalidatePath('/ar/club');
  return { success: true, status: nextStatus };
}

export async function toggleOrgPublication(orgId: string, currentStatus: PublicationStatus) {
  const supabase = createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const nextStatus: PublicationStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await supabase
    .from('organization_units')
    .update({
      publication_status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq('id', orgId);

  if (error) return { error: error.message };

  revalidatePath('/admin/org-units');
  return { success: true, status: nextStatus };
}

export async function toggleProjectPublication(projectId: string, currentStatus: PublicationStatus) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const nextStatus: PublicationStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await supabase
    .from('projects')
    .update({
      publication_status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq('id', projectId);

  if (error) return { error: error.message };

  revalidatePath('/admin/projects');
  revalidatePath('/en');
  revalidatePath('/ar');
  return { success: true, status: nextStatus };
}

export async function toggleEventPublication(eventId: string, currentStatus: PublicationStatus) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const nextStatus: PublicationStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await supabase
    .from('events')
    .update({
      publication_status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq('id', eventId);

  if (error) return { error: error.message };

  revalidatePath('/admin/events');
  return { success: true, status: nextStatus };
}

export async function toggleArticlePublication(articleId: string, currentStatus: PublicationStatus) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized' };

  const nextStatus: PublicationStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await supabase
    .from('articles')
    .update({
      publication_status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq('id', articleId);

  if (error) return { error: error.message };

  revalidatePath('/admin/articles');
  revalidatePath('/en');
  revalidatePath('/ar');
  return { success: true, status: nextStatus };
}
