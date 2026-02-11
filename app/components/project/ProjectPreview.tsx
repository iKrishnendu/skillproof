import { ProjectData } from "@/(dashboard)/project/types";
import { CheckCircle2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function ProjectPreview({ data }: { data: ProjectData }) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Live preview</h2>
        <p className="mt-1 text-base text-muted-foreground">
          Recruiters will see your project like this.
        </p>
      </div>

      <div className="h-px bg-muted" />

      {/* Project title */}
      <div className="space-y-2">
        <h3 className="text-2xl font-semibold tracking-tight">
          {data.name || "Project name"}
        </h3>

        {data.description ? (
          <p className="text-base text-muted-foreground">{data.description}</p>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {data.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {(data.liveUrl || data.docUrl || data.githubUrl) && (
        <div className="space-y-2">
          <h4 className="text-lg font-medium">Links</h4>
          <div className="flex flex-wrap gap-3 text-sm">
            {data.liveUrl && (
              <a
                href={data.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-muted px-3 py-1 font-medium text-blue-600 hover:underline"
              >
                Live demo
              </a>
            )}
            {data.docUrl && (
              <a
                href={data.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-muted px-3 py-1 font-medium text-blue-600 hover:underline"
              >
                Docs
              </a>
            )}
            {data.githubUrl && (
              <a
                href={data.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-muted px-3 py-1 font-medium text-blue-600 hover:underline"
              >
                Source
              </a>
            )}
          </div>
        </div>
      )}

      {/* Proof badge */}
      <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2">
        <CheckCircle2 className="size-5 text-blue-600" />
        <span className="text-sm font-medium">proof.json verified</span>
      </div>

      {/* API surface */}
      <div className="space-y-2">
        <h4 className="text-lg font-medium">API surface</h4>
        <pre className="rounded-xl bg-muted p-4 text-sm leading-relaxed overflow-x-auto">
          {data.apiList || "API list"}
        </pre>
      </div>

      {/* Markdown explanation */}
      <div className="space-y-2">
        <h4 className="text-lg font-medium">Project explanation</h4>

        <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="text-2xl font-medium text-foreground">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-xl font-medium text-foreground">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-lg font-medium text-foreground">
                  {children}
                </h3>
              ),
              p: ({ children }) => <p>{children}</p>,
              ul: ({ children }) => (
                <ul className="list-disc pl-5 space-y-2">{children}</ul>
              ),
              li: ({ children }) => <li>{children}</li>,
              strong: ({ children }) => (
                <strong className="font-medium text-foreground">
                  {children}
                </strong>
              ),
              code: ({ children }) => (
                <code className="rounded-md bg-muted px-1 py-0.5 text-sm font-mono">
                  {children}
                </code>
              ),
            }}
          >
            {data.explanation || "Project explanation"}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
