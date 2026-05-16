"use client";
import { useState } from "react";
import { tools, getRelatedTools } from "@/lib/tools";
import ToolLayout from "@/components/ToolLayout";
const tool = tools.find((t) => t.slug === "markdown-preview")!;

function simpleMarkdown(md: string): string {
  let html = md;
  html = html.replace(/^### (.+)$/gm,"<h3 style='font-family:Syne,sans-serif;font-size:1rem;font-weight:700;margin:12px 0 6px'>$1</h3>");
  html = html.replace(/^## (.+)$/gm,"<h2 style='font-family:Syne,sans-serif;font-size:1.2rem;font-weight:700;margin:16px 0 8px'>$1</h2>");
  html = html.replace(/^# (.+)$/gm,"<h1 style='font-family:Syne,sans-serif;font-size:1.5rem;font-weight:800;margin:16px 0 8px'>$1</h1>");
  html = html.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g,"<em>$1</em>");
  html = html.replace(/`(.+?)`/g,"<code style='background:#F5F5F2;padding:2px 6px;border-radius:4px;font-family:DM Mono,monospace;font-size:0.9em'>$1</code>");
  html = html.replace(/\[(.+?)\]\((.+?)\)/g,"<a href='$2' style='color:#FF5C28'>$1</a>");
  html = html.replace(/^> (.+)$/gm,"<blockquote style='border-left:3px solid #FF5C28;padding-left:12px;color:#6B6B78;margin:8px 0;font-style:italic'>$1</blockquote>");
  html = html.replace(/^---$/gm,"<hr style='border:0;border-top:1px solid #E2E2DD;margin:16px 0'/>");
  html = html.replace(/^- (.+)$/gm,"<li style='margin-bottom:4px'>$1</li>");
  html = html.replace(/\n\n/g,"</p><p style='margin:8px 0'>");
  return html;
}

export default function MarkdownPreviewPage() {
  const [md, setMd] = useState("# Hello ToolNest\n\nWrite **Markdown** here and see it *rendered* on the right.\n\n## Features\n- Live preview\n- No sign-up needed\n- Works in browser\n\n> Markdown is awesome for writing formatted content.");
  return (
    <ToolLayout tool={tool} relatedTools={getRelatedTools(tool.slug, tool.category)}
      howToUse={["Write Markdown syntax in the left editor.","See the rendered HTML preview update in real time on the right.","Supports headings, bold, italic, links, lists, blockquotes, and code.","Copy or use the rendered content in your project."]}
      about="Markdown is a lightweight markup language that converts plain text to HTML. The ToolNest Markdown Previewer lets you write and preview Markdown in real time. Used by developers, writers, and anyone working with README files, documentation, or blogs.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><div className="label">Markdown Editor</div><textarea className="tool-textarea" rows={16} value={md} onChange={e=>setMd(e.target.value)} style={{fontFamily:"DM Mono, monospace"}}/></div>
        <div>
          <div className="label">Preview</div>
          <div style={{border:"1.5px solid #E2E2DD",borderRadius:8,padding:16,minHeight:200,background:"white",lineHeight:1.7,fontSize:14}} dangerouslySetInnerHTML={{__html:simpleMarkdown(md)}}/>
        </div>
      </div>
    </ToolLayout>
  );
}
