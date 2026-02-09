import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  getHello() {
    return this.http.get<{ message: string }>(`${this.apiUrl}/hello`);
  }
}
