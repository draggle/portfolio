import Image from 'next/image'
import { GradientText } from '@/components/ui/gradient-text'
import { LinkPreview } from '@/components/ui/link-preview'
import { LinkedInBadgePreview } from '@/components/ui/linkedin-badge-preview'

export default function HomePage() {
  return (
    <div className="page">
      <h1>Ayan Bin Saif</h1>
      {/* .para divs, not <p>: LinkPreview's hover popup renders a <div>, invalid inside <p> */}
      <div className="para">
        I&apos;m studying{' '}
        <LinkPreview
          url="https://uwaterloo.ca/future-students/programs/applied-mathematics-scientific-computing"
          isStatic
          imageSrc="/previews/uwaterloo-program.png"
        >
          Applied Mathematics with Scientific Computing and Scientific Machine Learning
        </LinkPreview>{' '}
        at the{' '}
        {/* nowrap: the logo never gets stranded on the line above its name */}
        <span className="whitespace-nowrap">
          <Image className="inline-logo" src="/logos/uwaterloo.svg" alt="" width={32} height={32} />
          <LinkPreview url="https://uwaterloo.ca" isStatic imageSrc="/previews/uwaterloo.png">
            <GradientText
              /* plain inline, not the component's inline-flex: keeps the phrase on the
                 paragraph baseline, lets it wrap, and lets the <a>'s own underline through. */
              className="inline bg-[var(--bg)] dark:bg-[var(--bg)]"
            >
              University of Waterloo
            </GradientText>
          </LinkPreview>
        </span>
        . I am currently a Growth Engineer Intern at{' '}
        <span className="whitespace-nowrap">
          <Image className="inline-logo" src="/logos/pure.png" alt="" width={64} height={64} />
          <LinkPreview url="https://pureapp.com" isStatic imageSrc="/previews/pure.png">
            Pure
          </LinkPreview>
        </span>
        . Previously, I was the first engineering intern at{' '}
        <span className="whitespace-nowrap">
          <Image className="inline-logo" src="/logos/tern.png" alt="" width={32} height={32} />
          <LinkPreview url="https://tern.ai" isStatic imageSrc="/previews/tern.png">
            TERN
          </LinkPreview>
        </span>
        , where I worked on localization algorithms and engine optimization.
      </div>
      <div className="para">
        I&apos;m at an ambitious stage of my life. I believe that the most important thing about
        building software is to build something that improves people&apos;s lives. In the next few
        years, I want to have helped build something that makes a difference in the lives of millions 
        of people. I find it extremely rewarding knowing someone is able to benefit from my work.
      </div>
      <div className="para">
        Outside of work I play piano, guitar, and flute, all self-taught &mdash; piano since I was
        ten. The rest of my free time goes to playing video games, watching anime, and listening
        to music. I also love cats!
      </div>
      <div className="para">
        You can reach me by <a href="mailto:ayan.binsaif@uwaterloo.ca">email</a>, find me on{' '}
        <LinkPreview url="https://github.com/draggle" isStatic imageSrc="/previews/github.png">
          GitHub
        </LinkPreview>{' '}
        and <LinkedInBadgePreview>LinkedIn</LinkedInBadgePreview>, or read my{' '}
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">resume</a>.
      </div>
      <figure className="home-figure">
        <Image
          className="home-photo"
          src="/datedLaptopPic.jpg"
          alt="Me as a kid, sitting at a laptop"
          width={1600}
          height={1066}
          priority
        />
        <figcaption className="home-caption">
          Here&apos;s me at 3 years old on my dad&apos;s laptop. If you need help understanding my passion
          for computers you can look at my smile.
        </figcaption>
      </figure>
    </div>
  )
}
