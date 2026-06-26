import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function MarkdownEditor({ value, onChange }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <label className="label-field">Content</label>
        <textarea
          rows={20}
          className="input-field min-h-[420px]"
          value={value}
          onChange={event => onChange(event.target.value)}
          placeholder="Write your article in Markdown..."
        />
      </div>
      <div>
        <label className="label-field">Live Preview</label>
        <div className="prose prose-invert max-w-none rounded-3xl border border-white/10 bg-slate-900/70 p-6">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{value || 'Start typing to preview.'}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
