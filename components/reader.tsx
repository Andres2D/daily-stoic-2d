type Props = {
  title: string;
  dateTitle: string;
  quote: string[];
  author: string;
  interpretations: string[];
};

export default function Reader({
  title,
  dateTitle,
  quote,
  author,
  interpretations 
}: Props) {
  return (
    <section className="max-w-2xl mx-auto flex flex-col items-center p-6 sm:p-10">
      <h3 className='text-center mb-2'>{dateTitle}</h3>
      <h2 className='text-center font-bold text-xl'>{title}</h2>
      <div className="max-w-lg flex flex-col">
        <p 
          className="mb-2 mt-8 text-justify italic" 
          dangerouslySetInnerHTML={{__html: `“${quote.join('</br>')}”`}} 
        />
        <span className="text-end font-flair font-bold">-{author}</span>
      </div>
      <p 
        className="mb-2 mt-10 text-justify first-letter:text-4xl text-lg" 
        dangerouslySetInnerHTML={{__html: `${interpretations.join('</br>')}`}}
      />
    </section>
  )
}
