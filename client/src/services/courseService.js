import { apiRequest } from './api';

export async function getCourses({ search = '', department = '' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (department) params.set('department', department);
  const query = params.toString();
  const res = await apiRequest(`/courses${query ? `?${query}` : ''}`);
  return res.data;
}

export async function createCourse(data) {
  const res = await apiRequest('/courses', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return res.data;
}
