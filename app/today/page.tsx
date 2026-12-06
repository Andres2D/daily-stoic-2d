import { connection } from "next/server";
import { format } from 'date-fns';

import data from '../data/data.json';
import Reader from "@/components/reader";

export default async function Today() {

  await connection(); 

  const currentDate = format(new Date(), 'dd-MM');

  const currentQuote = (data as any)[currentDate] as any;

  if(!currentQuote) {
    return (
      <p>ERROR loading data</p>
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
