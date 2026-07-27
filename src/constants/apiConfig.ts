// Live Production Render REST API Base URL
export const API_BASE_URL = "https://studyhub-backend-server.onrender.com/api/v1";

export const API_ENDPOINTS = {
  // Auth
  ADMIN_LOGIN: `${API_BASE_URL}/admin/login`,
  ADMIN_REGISTER: `${API_BASE_URL}/admin/register`,
  ADMIN_PROFILE: `${API_BASE_URL}/admin/profile`,
  
  // Dashboard & Analytics
  DASHBOARD_STATS: `${API_BASE_URL}/admin/stats`,
  
  // Academic Management
  COLLEGES: `${API_BASE_URL}/admin/colleges`,
  COURSES: `${API_BASE_URL}/admin/courses`,
  SUBJECTS: `${API_BASE_URL}/admin/subjects`,
  
  // Material PDF & Video Upload
  MATERIALS: `${API_BASE_URL}/admin/materials`,
  
  // Banners & Layout
  BANNERS: `${API_BASE_URL}/admin/banners`,
  HOME_SECTIONS: `${API_BASE_URL}/admin/home-sections`,
  
  // Notifications Broadcast
  NOTIFICATIONS_BROADCAST: `${API_BASE_URL}/admin/notifications/broadcast`,
  
  // Student Directory & Moderation
  STUDENTS: `${API_BASE_URL}/admin/students`,
  STUDENT_FEEDBACK: `${API_BASE_URL}/admin/feedback`
};
