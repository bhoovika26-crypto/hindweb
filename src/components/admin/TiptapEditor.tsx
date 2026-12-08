'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import LinkExtension from '@tiptap/extension-link';
import ImageExtension from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import {
  Bold,
  Italic,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Table as TableIcon,
  Minus,
} from 'lucide-react';

export function TiptapEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      LinkExtension.configure({ openOnClick: false }),
      ImageExtension,
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: value,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          'editorial-prose min-h-[340px] max-h-[540px] overflow-y-auto p-5 bg-white border border-[#494331]/20 rounded-b-sm focus:outline-none',
      },
    },
  });

  if (!editor) return null;

  return (
    <div className="rounded-sm">
      <div className="flex flex-wrap items-center gap-1 border border-b-0 border-[#494331]/20 bg-[#DCE0D9] p-2 rounded-t-sm">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded text-xs ${editor.isActive('heading', { level: 2 }) ? 'bg-[#494331] text-[#DCE0D9]' : 'hover:bg-[#C1BCAC]'}`}
          title="Heading 2"
        >
          <Heading2 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-2 rounded text-xs ${editor.isActive('heading', { level: 3 }) ? 'bg-[#494331] text-[#DCE0D9]' : 'hover:bg-[#C1BCAC]'}`}
          title="Heading 3"
        >
          <Heading3 className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded text-xs ${editor.isActive('bold') ? 'bg-[#494331] text-[#DCE0D9]' : 'hover:bg-[#C1BCAC]'}`}
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded text-xs ${editor.isActive('italic') ? 'bg-[#494331] text-[#DCE0D9]' : 'hover:bg-[#C1BCAC]'}`}
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded text-xs ${editor.isActive('bulletList') ? 'bg-[#494331] text-[#DCE0D9]' : 'hover:bg-[#C1BCAC]'}`}
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded text-xs ${editor.isActive('orderedList') ? 'bg-[#494331] text-[#DCE0D9]' : 'hover:bg-[#C1BCAC]'}`}
          title="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
          }
          className="p-2 rounded text-xs hover:bg-[#C1BCAC]"
          title="Insert Comparison Table"
        >
          <TableIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="p-2 rounded text-xs hover:bg-[#C1BCAC]"
          title="Divider"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
