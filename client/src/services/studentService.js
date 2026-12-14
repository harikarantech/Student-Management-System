import { apiRequest } from './api';

export function getStudents({ search = '', department = '', status = '', page = 1, limit = 10 } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (department) params.set('department', department);
  if (status) params.set('status', status);
  params.set('page', String(page));
  params.set('limit', String(limit));

  return apiRequest(`/students?${params.toString()}`);
}

export async function getStudentStats() {
  const res = await apiRequest('/students/stats');
  return res.data;
}

export async function getStudent(id) {
  const res = await apiRequest(`/students/${id}`);
  return res.data;
}

export async function createStudent(data) {
  const res = await apiRequest('/students', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateStudent(id, data) {
  const res = await apiRequest(`/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return res.data;
}

export function deleteStudent(id) {
  return apiRequest(`/students/${id}`, {
    method: 'DELETE',
  });
}
