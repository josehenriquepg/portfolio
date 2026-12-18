import { Braces, GitBranch, Check } from "lucide-react";
import type { Portfolio } from "./data/portfolioData";

export function ProfileCard({ data }: { data: Portfolio }) {
  const profile = {
    [data.profile.name]: data.name,
    [data.profile.year]: data.birthYear,
    [data.profile.role]: data.role,
    [data.profile.focus]: data.focus,
    stack: data.mainStack,
    [data.profile.available]: data.available,
  };
  const fields = Object.entries(profile);
  return (
    <div className="art profile-card">
      <div className="editor-title">
        <span aria-hidden="true" className="traffic" />
        <Braces size={17} color="#ffcb71" /> {data.profile.file}
      </div>
      <code>
        <span className="row">{"{"}</span>
        {fields.map(([key, value], index) => (
          <span className="row field" key={key}>
            <span className="property">"{key}"</span>:{" "}
            <span className={typeof value}>
              {JSON.stringify(value).replaceAll('","', '", "')}
            </span>
            {index < fields.length - 1 && ","}
          </span>
        ))}
        <span className="row">{"}"}</span>
      </code>
      <div className="editor-footer">
        <GitBranch size={14} /> main
        <Check size={15} color="#59e1b2" className="ml-auto" /> JSON
      </div>
    </div>
  );
}
