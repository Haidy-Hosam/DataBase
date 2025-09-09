import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./Componants/navbar/navbar";
import { Footer } from "./Componants/footer/footer";
import { Body } from "./Componants/body/body";
import { Header } from "./Componants/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Body, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project_5');
}
