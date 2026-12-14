import { apiRequest } from './api';

export async function createEnrollment(data) {
  const res = await apiRequest('/enrollments', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateEnrollmentStatus(id, status) {
  const res = await apiRequest(`/enrollments/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
  return res.data;
}

export function deleteEnrollment(id) {
  return apiRequest(`/enrollments/${id}`, {
    method: 'DELETE',
  });
}
