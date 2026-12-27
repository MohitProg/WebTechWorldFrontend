import React, { memo, useRef } from "react";
import { Editor } from "@tinymce/tinymce-react";

const TextEdito = ({ value = "", onChange, editorRef: externalRef }) => {
  const internalRef = useRef(null);
  const targetRef = externalRef || internalRef;

  const handleEditorChange = (content) => {
    if (typeof onChange === "function") {
      onChange(content);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <Editor
        apiKey="t79yy0gecouxwd6mpjbgc2vkzlr0zv1bjdh7jsahn7p288j6"
        value={value}
        onInit={(_evt, editor) => {
          targetRef.current = editor;
        }}
        onEditorChange={handleEditorChange}
        init={{
          min_height: 540,
          menubar: false,
          branding: false,
          statusbar: true,
          elementpath: false,
          placeholder: "Start writing your article...",
          plugins:
            "image link media table code codesample lists advlist autoresize blockquote wordcount",
          autoresize_min_height: 540,
          autoresize_bottom_margin: 32,
          toolbar:
            "undo redo | blocks | bold italic underline strikethrough | " +
            "blockquote bullist numlist | link image table codesample code | " +
            "alignleft aligncenter alignright | removeformat",
          toolbar_sticky: false,
          codesample_languages: [
            { text: "JavaScript", value: "javascript" },
            { text: "TypeScript", value: "typescript" },
            { text: "React (JSX)", value: "jsx" },
            { text: "HTML/XML", value: "markup" },
            { text: "CSS", value: "css" },
            { text: "SQL", value: "sql" },
            { text: "Python", value: "python" },
            { text: "Java", value: "java" },
            { text: "C", value: "c" },
            { text: "C++", value: "cpp" },
            { text: "Bash", value: "bash" },
            { text: "JSON", value: "json" },
          ],
          image_advtab: true,
          automatic_uploads: false,
          file_picker_types: "image",
          content_style: `
            body {
              font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
              font-size: 16px;
              line-height: 1.75;
              color: #1c1917;
              background-color: #ffffff;
              padding: 18px 24px;
              max-width: 100%;
            }
            h1, h2, h3, h4 {
              font-family: "Newsreader", Georgia, serif;
              color: #141413;
              font-weight: 600;
              line-height: 1.3;
              margin-top: 1.6em;
              margin-bottom: 0.5em;
            }
            p { margin-bottom: 1em; }
            blockquote {
              border-left: 2px solid #244b43;
              padding-left: 1rem;
              color: #57534e;
              font-family: "Newsreader", Georgia, serif;
              font-style: italic;
            }
            img {
              max-width: 100%;
              height: auto;
              border-radius: 10px;
              margin: 1rem 0;
            }
            pre {
              background-color: #18181b;
              color: #f4f4f5;
              padding: 1rem 1.25rem;
              border-radius: 10px;
              overflow-x: auto;
              font-size: 14px;
            }
            code {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              background-color: #f4f4f5;
              padding: 0.12rem 0.35rem;
              border-radius: 4px;
              font-size: 0.9em;
            }
            pre code {
              background-color: transparent;
              padding: 0;
            }
          `,
          setup: (editor) => {
            editor.on("drop", (event) => {
              if (event.dataTransfer?.files?.length > 0) {
                const droppedFile = event.dataTransfer.files[0];
                if (!droppedFile.type.startsWith("image/")) return;
                event.preventDefault();
                const reader = new FileReader();
                reader.onload = (e) => {
                  const imgTag = `<img src="${e.target.result}" alt="Article image" />`;
                  editor.insertContent(imgTag);
                };
                reader.readAsDataURL(droppedFile);
              }
            });
          },
        }}
      />
    </div>
  );
};

export default memo(TextEdito);
