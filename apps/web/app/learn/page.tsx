
async function getLessons() {
  const url = process.env.NEXT_PUBLIC_API_URL + '/v1/lessons';
  const res = await fetch(url, { cache: 'no-store' });
  return res.json();
}

export default async function LearnPage() {
  const data = await getLessons();
  return (
    <div>
      <h2>Lessons</h2>
      <ul>
        {data.items?.map((l: any) => (
          <li key={l.id}>
            <strong>{l.title}</strong> — {l.category} / {l.level} [{l.language}]
          </li>
        ))}
      </ul>
    </div>
  );
}
