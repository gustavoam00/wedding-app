import { useState } from "react";
import "./App.css";

const photos = ["photo-1.jpg", "photo-2.jpg", "photo-3.jpg", "photo-4.jpg"];

function Photo({
  file,
  number,
  selected,
  onSelect,
}: {
  file: string;
  number: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <div className="photo photo-missing">{file}</div>;
  }

  return (
    <button
      type="button"
      className={selected ? "photo-frame is-selected" : "photo-frame"}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <img
        className="photo"
        src={`${import.meta.env.BASE_URL}photos/${file}`}
        alt={`Photo ${number}`}
        onError={() => setMissing(true)}
      />
    </button>
  );
}

export default function App() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <main>
      <h1>La and Domi's wedding!</h1>
      <ul className="photos">
        {photos.map((file, index) => (
          <li key={file}>
            <Photo
              file={file}
              number={index + 1}
              selected={selected === file}
              onSelect={() =>
                setSelected((current) => (current === file ? null : file))
              }
            />
          </li>
        ))}
      </ul>
      <a
        className="registry"
        href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      >
        Go to wedding registry
      </a>
    </main>
  );
}
