import { ApiService } from '../shared/api.service';

export class StudentsService {
  private api = new ApiService();

  getAll() {
    return this.api.get('students');
  }

  getById(id: string) {
    return this.api.get(`students/${id}`);
  }

  create(student: any) {
    return this.api.post('students', student);
  }

  update(id: string, student: any) {
    return this.api.put(`students/${id}`, student);
  }

  delete(id: string) {
    return this.api.delete(`students/${id}`);
  }
}
