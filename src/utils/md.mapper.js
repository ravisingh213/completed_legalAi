import { marked } from "marked";
import sanitizeHtml from "sanitize-html";

export class MarkdownUtils {
  /**
   * Converts a Markdown string to sanitized HTML.
   * @param markdown - The Markdown content to convert.
   * @returns The converted HTML string.
   */
  static markdownToHtml = (markdown) => {
    // Convert Markdown to HTML
    const rawHtml = marked(markdown);

    // Sanitize the HTML to prevent XSS attacks
    const sanitizedHtml = sanitizeHtml(rawHtml);

    return sanitizedHtml;
  };
}

