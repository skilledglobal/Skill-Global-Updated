// Talks to the Skilled Global backend (Node + Express + MongoDB).
// The address comes from .env -> VITE_API_URL (default: http://localhost:5000/api).
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors; // { fieldName: "message" } when the server validated the form
  }
}

/**
 * apiRequest('/contact', { json: {...} })      -> JSON body
 * apiRequest('/talent',  { formData })          -> multipart body (CV upload)
 * apiRequest('/auth/me', { method: 'GET' })     -> no body
 */
export async function apiRequest(path, { method = 'POST', json, formData } = {}) {
  const options = { method, credentials: 'include', headers: {} };

  if (formData) {
    options.body = formData; // the browser sets the multipart boundary itself
  } else if (json !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(json);
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new ApiError('Cannot reach the server. Please check your internet connection and try again.', 0);
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    /* empty or non-JSON response */
  }

  if (!response.ok) {
    throw new ApiError(data.message || 'Something went wrong. Please try again.', response.status, data.errors);
  }
  return data;
}

/**
 * Downloads a file from a protected endpoint (e.g. an applicant's CV) using the admin login cookie.
 * A plain <a href> would work too, but this shows a proper error message if the download fails.
 */
export async function apiDownload(path, filename) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { credentials: 'include' });
  } catch {
    throw new ApiError('Cannot reach the server. Please check your connection and try again.', 0);
  }

  if (!response.ok) {
    let data = {};
    try {
      data = await response.json();
    } catch {
      /* non-JSON error */
    }
    throw new ApiError(data.message || 'The download failed. Please try again.', response.status);
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
