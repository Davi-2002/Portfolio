import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  hardSkills = 
  [
    {
      Category: "Back-end",
      Technologies: ["C#", ".NET", "ASP.NET", "Dapper", "MVC"]
    },
    {
      Category: "Front-end",
      Technologies: ["HTML", "CSS", "Javascript", "TypeScript", "Angular", "Bootstrap"]
    },
        {
      Category: "Banco de Dados",
      Technologies: ["SQL Server", "SQLite", "MySQL"]
    },
        {
      Category: "Versionamento",
      Technologies: ["Git", "Github", "Git Flow"]
    },
        {
      Category: "Qualidade & IA",
      Technologies: ["Testes Unitários (xUnit)", "Integração com IA (GeminiAPI)"]
    },
        {
      Category: "Cloud & DevOps",
      Technologies: ["Azure (App Service)", "CI / CD (Github Actions)"]
    },
        {
      Category: "Metodologias Ágeis",
      Technologies: ["Scrum"]
    },
        {
      Category: "Desktop",
      Technologies: ["Windows Forms"]
    }
  ];
}
