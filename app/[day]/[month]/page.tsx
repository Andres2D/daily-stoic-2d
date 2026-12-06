import Reader from '@/components/reader';
import data from '../../data/data.json';
import ErrorPage from '@/components/error-page';

export default async function Daily({
  params,
}: {
  params: Promise<{ day: string, month: string }>
}) {
  const { day, month } = await params;

  const currentQuote = (data as any)[`${day}-${month}`] as any;

  if(!currentQuote) {
    return (
      <ErrorPage />
    )
  }

  const {
    title,
    dateTitle,
    quote,
    author,
    interpretations 
  } = currentQuote;

  return (
    <Reader 
      title={title}
      dateTitle={dateTitle}
      quote={quote}
      author={author}
      interpretations={interpretations} 
    />
  )
}
