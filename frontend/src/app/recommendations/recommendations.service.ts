import { ApiService } from '../shared/api.service';

export class RecommendationsService {
  private api = new ApiService();

  // Récupère toutes les recommandations
  getAll() {
    return this.api.get('recommendations');
  }

  // Récupère les recommandations pour un étudiant spécifique
  getByStudentId(studentId: string) {
    return this.api.get(`recommendations/student/${studentId}`);
  }

  // Crée une nouvelle recommandation
  create(recommendation: any) {
    return this.api.post('recommendations', recommendation);
  }

  // Met à jour une recommandation existante
  update(id: string, recommendation: any) {
    return this.api.put(`recommendations/${id}`, recommendation);
  }

  // Supprime une recommandation
  delete(id: string) {
    return this.api.delete(`recommendations/${id}`);
  }
}
