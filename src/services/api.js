import axios from 'axios';

const API_URL = 'https://69e895f455d62f34797965af.mockapi.io/employees';

export default {
  getEmployees() {
    return axios.get(API_URL);
  },
  addEmployee(employee) {
    return axios.post(API_URL, employee);
  },
  updateEmployee(id, employee) {
    return axios.put(`${API_URL}/${id}`, employee);
  },
  deleteEmployee(id) {
    return axios.delete(`${API_URL}/${id}`);
  }
}
