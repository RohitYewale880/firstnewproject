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
  employees = [
    { id: 1, name: 'Rohit', salary: 30000 },
    { id: 2, name: 'Amit', salary: 40000 },
    { id: 3, name: 'Sneha', salary: 35000 }
  ];
  movies = [
    {
      name: 'KGF Chapter 2',
      rating: 9.2,
      img: 'https://upload.wikimedia.org/wikipedia/en/d/d7/K.G.F_Chapter_2.jpg'
    },
    {
      name: 'Pushpa',
      rating: 8.5,
      img: 'https://upload.wikimedia.org/wikipedia/en/2/2c/Pushpa_-_The_Rise_%282021_film%29.jpg'
    },
    {
      name: 'RRR',
      rating: 9.0,
      img: 'https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg'
    },
    {
      name: 'Jawan',
      rating: 8.2,
      img: 'https://upload.wikimedia.org/wikipedia/en/3/39/Jawan_film_poster.jpg'
    }
  ];
  products = [
    { id: 1, name: 'Mobile', price: 20000 },
    { id: 2, name: 'Laptop', price: 50000 }
  ];
  fruits = ['Apple', 'Banana', 'Mango', 'Orange'];
}
