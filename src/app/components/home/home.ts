import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Projects } from '../projects/projects';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [Hero, Projects, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}