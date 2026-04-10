import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'I love JS';
  para = `Lorem Ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development to fill spaces where content will eventually appear. It allows designers and developers to focus on layout`;
  users = ['Rohit', 'Amit', 'Sneha', 'Pooja'];
  numbers = [10, 20, 30, 40];
  students = [
    { name: 'Rohit', age: 22, city: 'Mumbai' },
    { name: 'Amit', age: 24, city: 'Pune' },
    { name: 'Sneha', age: 21, city: 'Nagpur' }
  ];
}
