import { Component } from '@angular/core';
import { HeroSection } from '../hero-section/hero-section';
import { FruitsSection } from '../fruits-section/fruits-section';
import { FruitSaladSection } from '../fruit-salad-section/fruit-salad-section';
import { JuicesSection } from '../juices-section/juices-section';
import { AboutUsSection } from '../about-us-section/about-us-section';
import { ContactSection } from '../contact-section/contact-section';

@Component({
  selector: 'app-home',
  imports: [HeroSection, FruitsSection, FruitSaladSection, JuicesSection, AboutUsSection, ContactSection],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
