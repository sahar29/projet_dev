import { ApiService } from '../shared/api.service';

export class OffersService {
  private api = new ApiService();

  getAll() {
    return this.api.get('offers');
  }

  getById(id: string) {
    return this.api.get(`offers/${id}`);
  }

  create(offer: any) {
    return this.api.post('offers', offer);
  }

  update(id: string, offer: any) {
    return this.api.put(`offers/${id}`, offer);
  }

  delete(id: string) {
    return this.api.delete(`offers/${id}`);
  }
}
