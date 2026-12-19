import type {
  ApiResponse,
  BranchItem,
  ClassTypeItem,
  EnquiryItem,
  GalleryItem,
  SiteSettingsData,
  TeacherProfile,
} from '@dance-academy/shared';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    cache: 'no-store',
  });

  const json = (await res.json()) as ApiResponse<T>;
  if (!res.ok || !json.success) {
    throw new Error(json.message || `Request failed (${res.status})`);
  }
  return json.data as T;
}

export const api = {
  // Public GETs
  getTeacher: () => request<TeacherProfile | null>('/teacher'),
  getClasses: (category?: string) =>
    request<ClassTypeItem[]>(
      category && category !== 'All'
        ? `/classes?category=${encodeURIComponent(category)}`
        : '/classes'
    ),
  getGallery: (category?: string) =>
    request<GalleryItem[]>(
      category && category !== 'All'
        ? `/gallery?category=${encodeURIComponent(category)}`
        : '/gallery'
    ),
  getBranches: () => request<BranchItem[]>('/branches'),
  getSettings: () => request<SiteSettingsData | null>('/settings'),

  // Public Enquiry POST
  submitEnquiry: (payload: {
    name: string;
    phone: string;
    email: string;
    classInterest: string;
    branch: string;
    message: string;
    website?: string;
    captchaToken?: string;
  }) =>
    request<EnquiryItem>('/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Auth
  login: (email: string, password: string) =>
    request<{ token: string; user: { id: string; email: string; name: string; role: string } }>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    ),

  // Admin CRUD
  getEnquiries: (token: string, status?: string) =>
    request<EnquiryItem[]>(
      status && status !== 'all' ? `/enquiries?status=${status}` : '/enquiries',
      {},
      token
    ),
  updateEnquiryStatus: (token: string, id: string, status: 'new' | 'contacted' | 'archived') =>
    request<EnquiryItem>(
      `/enquiries/${id}`,
      { method: 'PATCH', body: JSON.stringify({ status }) },
      token
    ),
  deleteEnquiry: (token: string, id: string) =>
    request<void>(`/enquiries/${id}`, { method: 'DELETE' }, token),

  updateTeacher: (token: string, data: TeacherProfile) =>
    request<TeacherProfile>('/teacher', { method: 'PUT', body: JSON.stringify(data) }, token),

  createClass: (token: string, data: Omit<ClassTypeItem, '_id'>) =>
    request<ClassTypeItem>('/classes', { method: 'POST', body: JSON.stringify(data) }, token),
  updateClass: (token: string, id: string, data: Omit<ClassTypeItem, '_id'>) =>
    request<ClassTypeItem>(`/classes/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),
  deleteClass: (token: string, id: string) =>
    request<void>(`/classes/${id}`, { method: 'DELETE' }, token),

  createGalleryItem: (token: string, data: Omit<GalleryItem, '_id'>) =>
    request<GalleryItem>('/gallery', { method: 'POST', body: JSON.stringify(data) }, token),
  deleteGalleryItem: (token: string, id: string) =>
    request<void>(`/gallery/${id}`, { method: 'DELETE' }, token),

  createBranch: (token: string, data: Omit<BranchItem, '_id'>) =>
    request<BranchItem>('/branches', { method: 'POST', body: JSON.stringify(data) }, token),
  updateBranch: (token: string, id: string, data: Omit<BranchItem, '_id'>) =>
    request<BranchItem>(`/branches/${id}`, { method: 'PUT', body: JSON.stringify(data) }, token),
  deleteBranch: (token: string, id: string) =>
    request<void>(`/branches/${id}`, { method: 'DELETE' }, token),

  updateSettings: (token: string, data: SiteSettingsData) =>
    request<SiteSettingsData>('/settings', { method: 'PUT', body: JSON.stringify(data) }, token),

  uploadMedia: (token: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return request<{ url: string; publicId: string; type: string }>(
      '/upload',
      { method: 'POST', body: formData },
      token
    );
  },
};
