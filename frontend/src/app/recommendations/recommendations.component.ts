import { RecommendationsService } from './recommendations.service';
import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`
})
export class AppComponent {}


bootstrapApplication(AppComponent)
  .catch(err => console.error(err));

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [CommonModule],
  template: `<h2>Recommendations</h2>`
})

export class RecommendationsComponent {
  private service = new RecommendationsService();
  recommendations: any[] = [];

  async init() {
    this.recommendations = await this.service.getAll();
    this.render();
  }

  async addRecommendation(recommendation: any) {
    await this.service.create(recommendation);
    await this.init();
  }

  async updateRecommendation(id: string, data: any) {
    await this.service.update(id, data);
    await this.init();
  }

  async deleteRecommendation(id: string) {
    await this.service.delete(id);
    await this.init();
  }

  async getForStudent(studentId: string) {
    this.recommendations = await this.service.getByStudentId(studentId);
    this.render();
  }

  render() {
    console.log(this.recommendations);
    // Ici tu peux manipuler le DOM ou afficher tes recommandations dans ton HTML
  }
}
