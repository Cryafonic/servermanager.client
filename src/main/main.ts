import { Component } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [RouterOutlet],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {
  private socket: Socket;
  private readonly WS_URL = 'ws://localhost:5000/chat';

  constructor() {
    this.socket = io(this.WS_URL, {
      transports: ['websocket'],
    });

    this.socket.on('connect', () => {
      console.log('Connected to backend');
    });

    this.socket.on('message', (msg: string) => {
      console.log('From server:', msg);
    });

    this.socket.send('Hello!');
  }
}
