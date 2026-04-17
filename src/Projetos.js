import React from "react";

export default function Projetos() {
  const listaProjetos = [
    { id: 1, nome: "SGET - Gestão Estratégica", desc: "Arquitetura completa de um sistema de gestão de escalas. Foco em diagramas de caso de uso, classes e documentação de requisitos funcionais/não-funcionais." },
    { id: 2, nome: "Interface de Escalas Web", desc: "Desenvolvimento de interface responsiva para visualização de escalas, aplicando conceitos de UI/UX e estruturação semântica de dados." },
    { id: 3, nome: "Sistema de Ponto Digital", desc: "Protótipo funcional de registro de jornada de trabalho. Projeto focado na usabilidade do colaborador e consistência visual do painel administrativo." }
  ];

  return (
    <section className="projetos-container">
      <h2>Meus Projetos</h2>
      <div className="grid">
        {listaProjetos.map((proj) => (
          <div key={proj.id} className="card">
            <h3>{proj.nome}</h3>
            <p>{proj.desc}</p>
            <a href="#">Ver no GitHub</a>
          </div>
        ))}
      </div>
    </section>
  );
}