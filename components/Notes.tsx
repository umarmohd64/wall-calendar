interface NotesProps {
  note: string;
  setNote: (value: string) => void;
}

export default function Notes({ note, setNote }: NotesProps) {
  return (
    <div>
      <h3>Notes</h3>
      <textarea
        placeholder="Write notes for selected dates..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
    </div>
  );
}