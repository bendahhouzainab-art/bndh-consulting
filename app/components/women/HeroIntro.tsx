import Handwritten from './Handwritten';

export default function HeroIntro({ tagline }: { tagline: string }) {
  return (
    <div>
      <Handwritten />
      <p>{tagline}</p>
      <a className="btn" href="#stories">Read the stories</a>
      <a className="more" href="#athletes">Find resources</a>
    </div>
  );
}
