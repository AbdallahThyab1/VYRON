'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

/**
 * Strict database-level authorization check.
 * Verifies that the user has an active record in public.admin_users.
 */
async function verifyAdminAuth() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return { authorized: false, error: 'Unauthorized: Authentication required', supabase: null };
  }

  const { data: adminRecord, error: adminError } = await supabase
    .from('admin_users')
    .select('role, is_active')
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single();

  if (adminError || !adminRecord) {
    return {
      authorized: false,
      error: 'Forbidden: User is not an authorized administrator in public.admin_users',
      supabase: null,
    };
  }

  return { authorized: true, user, role: adminRecord.role, supabase };
}

export async function toggleTeamPublication(teamId: string, currentStatus: string) {
  const auth = await verifyAdminAuth();
  if (!auth.authorized || !auth.supabase) {
    return { error: auth.error };
  }

  const nextStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await auth.supabase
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

export async function toggleOrgPublication(orgId: string, currentStatus: string) {
  const auth = await verifyAdminAuth();
  if (!auth.authorized || !auth.supabase) return { error: auth.error };

  const nextStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await auth.supabase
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

export async function toggleProjectPublication(projectId: string, currentStatus: string) {
  const auth = await verifyAdminAuth();
  if (!auth.authorized || !auth.supabase) return { error: auth.error };

  const nextStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await auth.supabase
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

export async function toggleEventPublication(eventId: string, currentStatus: string) {
  const auth = await verifyAdminAuth();
  if (!auth.authorized || !auth.supabase) return { error: auth.error };

  const nextStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await auth.supabase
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

export async function toggleArticlePublication(articleId: string, currentStatus: string) {
  const auth = await verifyAdminAuth();
  if (!auth.authorized || !auth.supabase) return { error: auth.error };

  const nextStatus = currentStatus === 'published' ? 'draft' : 'published';

  const { error } = await auth.supabase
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
