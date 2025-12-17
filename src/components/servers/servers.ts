import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-servers',
  imports: [HttpClientModule],
  templateUrl: './servers.html',
  styleUrl: './servers.scss',
})
export class Servers {
  servers: any;

  constructor(private http: HttpClient) {
    http.get('http://localhost:5000/api/list').subscribe({
      next: (res: any) => {
        this.servers = res.data;
      },
      error: (res) => {
        console.log(res);
      },
    });
  }
}
