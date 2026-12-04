// Renders plain text and turns https:// URLs and email addresses into links.
const pattern = /(https:\/\/[^\s）)]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

export default function LinkedText({ text }: { text: string }) {
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, index) => {
        if (index % 2 === 0) return part;
        const href = part.startsWith("https://") ? part : `mailto:${part}`;
        return (
          <a key={index} href={href} className="text-teal-200 underline-offset-4 hover:underline">
            {part}
          </a>
        );
      })}
    </>
  );
}
