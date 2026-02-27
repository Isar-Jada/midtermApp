import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-interpolation',
  imports: [JsonPipe, FormsModule],
  templateUrl: './interpolation.html',
  styleUrl: './interpolation.css',
})
export class Interpolation {
  title: string = 'Angular Data Binding Demo';
  studentName: string = 'Jada Mayumi M. Isar';
  courseCode: string = 'APPDEV';
  currentYear: number = new Date().getFullYear();
  roles = ['Admin', 'Editor', 'Viewer'];
  text: string = '{{ exppresion }}';
  curly: string = '{{ }}';
  common: string = '{{ username }}';
  methods: string = '{{ getStatus() }}';
  dotnot: string = '{{ user.name }}';
  dotnot2: string = '{{ user?.profile?.email }}';
  jpipe: string = '{{ user | json }}';
  isActive: boolean = false;
  //object type
  user: User = {
    name: 'Jada Mayumi',
    position: 'Software Engineer',
    

  }
}
