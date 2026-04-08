// Centralized API fetch wrapper
async function apiCall(method, path, body = null, isFormData = false) {
  const token = localStorage.getItem('jwtToken');
  const headers = {};
  if (!isFormData) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const opts = { method, headers };
  if (body) opts.body = isFormData ? body : JSON.stringify(body);

  const res = await fetch(API_BASE + path, opts);

  if (res.status === 401) {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('currentUser');
    window.location.href = '/index';
    return;
  }
  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

const API = {
  get:    (path)        => apiCall('GET',    path),
  post:   (path, body)  => apiCall('POST',   path, body),
  put:    (path, body)  => apiCall('PUT',    path, body),
  patch:  (path, body)  => apiCall('PATCH',  path, body),
  delete: (path)        => apiCall('DELETE', path),
  upload: (path, form)  => apiCall('POST',   path, form, true),
};
