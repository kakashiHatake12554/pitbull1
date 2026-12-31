const values = [
  {
    title: 'Just one breed',
    body: 'Our listings, advice and product choices are all about American Pit Bull Terriers.',
  },
  {
    title: 'Adoption starts with a conversation',
    body: 'We’d rather talk things through than rush. Every puppy should go to a home that suits them.',
  },
  {
    title: 'Straight answers',
    body: 'Each listing shows only what we know. If a detail is missing, ask and we’ll tell you.',
  },
  {
    title: 'Kit that holds up',
    body: 'Collars, harnesses and toys picked with strong, active dogs in mind.',
  },
]

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="bg-primary text-primary-foreground">
      <div className="container-page flex flex-col gap-12 py-20 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="eyebrow !text-primary-foreground/80">Why shop with us</p>
          <h2 id="why-title" className="text-balance text-3xl md:text-[2.5rem]">
            Why families choose us
          </h2>
        </div>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {values.map(({ title, body }) => (
            <li key={title} className="flex flex-col gap-3 border-t border-primary-foreground/25 pt-6">
              <h3 className="text-2xl">{title}</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/80">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
