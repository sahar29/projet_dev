export class ApiService {
  private baseUrl = 'http://localhost:3000/api';

  async get(endpoint: string) {
    const res = await fetch(`${this.baseUrl}/${endpoint}`);
    return res.json();
  }

  async post(endpoint: string, data: any) {
    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  }

  async put(endpoint: string, data: any) {
    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  }

  async delete(endpoint: string) {
    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: 'DELETE'
    });
    return res.json();
  }
}
