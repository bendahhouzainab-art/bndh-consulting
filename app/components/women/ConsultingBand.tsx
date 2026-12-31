import Link from 'next/link';

export default function ConsultingBand() {
  return (
    <section className="br" aria-labelledby="consulting-title">
      <div className="w">
        <div>
          <h2 id="consulting-title">Want to play abroad?</h2>
          <p>BNDH Consulting offers one-on-one advice on college sports, scholarships and academies.</p>
        </div>
        <Link href="/consulting#book">Book a consultation</Link>
      </div>
    </section>
  );
}
