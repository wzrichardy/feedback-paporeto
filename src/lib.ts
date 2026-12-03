export type Rating = 'Ótimo' | 'Bom' | 'Ruim' | 'Péssimo';
export type Feedback = {
  id: string;
  created_at: string;
  overall: Rating;
  idea_rating: string;
  learning_rating: string;
  watch_interest: string;
  liked_text: string | null;
  improvement_text: string | null;
  full_name: string;
  is_student: boolean;
  grade: string | null;
  class_name: string | null;
  school_relation: string | null;
};
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Não foi possível concluir a operação.');
  return body as T;
}
