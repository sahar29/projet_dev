import { Component, OnInit, inject } from '@angular/core';
import { ApiService } from './services/api';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private api = inject(ApiService);
  message = '';

  ngOnInit() {
    this.api.getHello().subscribe(res => {
      this.message = res.message;
    });
  }
}
