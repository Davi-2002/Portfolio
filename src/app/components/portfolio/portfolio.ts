import { Component } from '@angular/core';
import { Project } from '../../models/project';

@Component({
  selector: 'app-portfolio',
  standalone: false,
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  currentIndex: number = 0;
  projects: Project[] = 
  [{title: "Logic Challenger", 
    description: `Aplicação web de desafios lógicos gerados por IA (Gemini), 
com validação de respostas em tempo real. Implementado CI/CD via GitHub Actions integrado ao Azure, testes automatizados (xUnit) e design responsivo.`, 
    mediaUrl:"1.PNG", 
    mediaType: "image",
    githubUrl: "https://github.com/Davi-2002/Logic_Challenger",
    siteUrl: "https://logic-challenger-ai-hahgfmfsh0ambcc3.northcentralus-01.azurewebsites.net/"
  },
  { title: "Sudoku Web", 
    description: `Jogo de Sudoku responsivo desenvolvido com JavaScript puro
(Vanilla JS), focado na manipulação do DOM e lógica de validação.`, 
    mediaUrl:"sudoku-web.mp4", 
    mediaType: "video",
    githubUrl: "https://github.com/Davi-2002/Sudoku-Web",
    siteUrl: "https://davi-2002.github.io/Sudoku-Web/"
  },
  { title: "Lista de Tarefas", 
    description:`Aplicação web para gerenciamento de tarefas desenvolvida
em ASP.NET (MVC), C#, SQL Server e Dapper. 
Permite criar, editar, excluir, concluir, ordenar e filtrar tarefas.`, 
    mediaUrl:"todolist.mp4", 
    mediaType: "video",
    githubUrl: "https://github.com/Davi-2002/Lista-de-Tarefas-ASP.NET"
  },
  { title: "APIpokémon", 
    description:`Aplicação console em C# para consumir dados da PokéAPI
(projeto do desafio 7DaysOfCode).
Permite o usuário escolher um Pokémon para adoção, estilo jogo Tamagotchi.`, 
    mediaUrl:"umbreon.PNG", 
    mediaType: "image",
    githubUrl: "https://github.com/Davi-2002/APIpokemon-7DaysOfCode"
  }];

  next()
  {
    if(this.currentIndex < this.projects.length-1)
    {
      this.currentIndex++;
    }
    else{
      this.currentIndex = 0;
    }
  }

  previous()
  {
        if(this.currentIndex > 0)
    {
      this.currentIndex--;
    }
    else{
      this.currentIndex = this.projects.length-1;
    }
  }

  goToProject(i: number)
  {
    this.currentIndex = i;
  }
}