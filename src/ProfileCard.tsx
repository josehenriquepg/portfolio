import { Braces, GitBranch, Check } from "lucide-react";
import { data } from "./data/portfolioData";

export function ProfileCard() {
  const profile = {
    nome: data.name,
    anoNascimento: data.birthYear,
    cargo: data.role,
    foco: data.focus,
    stack: data.mainStack,
    disponivelParaTrabalho: data.available,
  };
  const fields = Object.entries(profile);
  return (
    <div className="art profile-card">
      <div className="editor-title">
        <span aria-hidden="true" className="traffic" />
        <Braces size={17} color="#ffcb71" /> perfil.json
      </div>
      <code>
        <span className="row">{"{"}</span>
        {fields.map(([key, value], index) => (
          <span className="row field" key={key}>
            <span className="property">"{key}"</span>:{" "}
            <span className={typeof value}>{JSON.stringify(value).replaceAll('","', '", "')}</span>
            {index < fields.length - 1 && ","}
          </span>
        ))}
        <span className="row">{"}"}</span>
      </code>
      <div className="editor-footer">
        <GitBranch size={14}/> main
        <Check size={15} color="#59e1b2" className="ml-auto"/> JSON
      </div>
    </div>
  );
}
