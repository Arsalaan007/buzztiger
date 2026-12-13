/** Splits a sentence into .w spans for the scrubbed word-fill effect. */
export default function Words({ text, accent = [] as string[] }: { text: string; accent?: string[] }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className={`w${accent.includes(w.replace(/[.,]/g, "")) ? " acc" : ""}`}>{w} </span>
      ))}
    </>
  );
}
