// "**굵게**" 표시를 <strong>으로 바꾼다
export function Bold({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i} className="font-bold">{part}</strong> : part));
}
