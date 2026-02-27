import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: false,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  name : string = "Davi Almeida De Oliveira";
  objective : string = `Sou movido pela criação e resolução de problemas. Participei de GameJams e Hackathons, experiências que me ensinaram a trabalhar sob pressão, 
  colaborar em equipe e entregar produtos funcionais com prazos curtos.
Atualmente, desenvolvo projetos pessoais para portfólio (disponíveis no meu GitHub), focando em boas práticas de código e arquitetura.
Estou em busca da minha primeira oportunidade na área de desenvolvimento, onde possa aplicar minha dedicação e vontade de aprender para contribuir com a equipe.`;
  photoUrl: string = 'mim.jpeg';
}
