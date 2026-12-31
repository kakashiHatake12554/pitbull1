import Image from 'next/image'

const topics = [
  {
    title: 'Home and care',
    body: 'A safe home, a comfortable bed and plenty of time together. These dogs love being around their people.',
  },
  {
    title: 'Training',
    body: 'Start early with short, reward-based sessions. Consistency matters more than length.',
  },
  {
    title: 'Socialisation',
    body: 'Introduce new people, places, sounds and calm dogs gradually so your puppy grows up relaxed.',
  },
  {
    title: 'Feeding',
    body: 'A complete diet suited to their age, and a healthy weight. Your vet can help you plan portions.',
  },
  {
    title: 'Exercise',
    body: 'Daily walks, play and games that make them think. A tired dog is usually a settled one.',
  },
  {
    title: 'Vet care',
    body: 'Register with a local vet early and follow the routine care plan they recommend.',
  },
]

export function ResponsibleOwnership() {
  return (
    <section id="responsible-ownership" aria-labelledby="ownership-title" className="container-page scroll-mt-24 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <p className="eyebrow">Before you adopt</p>
          <h2 id="ownership-title" className="text-balance text-3xl text-foreground md:text-[2.5rem]">
            What a puppy needs from you
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            American Pit Bull Terriers are affectionate, clever and energetic. These are the basics worth planning for.
          </p>
          <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-sm bg-muted">
            <Image
              src="/images/training.jpg"
              alt="An owner kneeling on grass training a young American Pit Bull Terrier to sit"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:self-center">
          {topics.map((t) => (
            <li key={t.title} className="flex flex-col gap-2 border-t border-border py-6">
              <h3 className="text-xl text-foreground">{t.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
