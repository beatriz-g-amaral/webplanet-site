export default function Testimonial() {
  return (
    <section className="testimonial-section">
      <div className="container testimonial-inner reveal">
        <svg className="testimonial-quote-icon" width="32" height="32" viewBox="0 0 24 24" fill="var(--accent)">
          <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17c0 2.73 2.1 4.83 4.5 5.73v3.1a8.33 8.33 0 0 1-2.5-1.5l-1 1.5A9.9 9.9 0 0 0 8 22v-5.1a5.17 5.17 0 0 0-.83-10.9ZM17.17 6A5.17 5.17 0 0 0 12 11.17c0 2.73 2.1 4.83 4.5 5.73v3.1a8.33 8.33 0 0 1-2.5-1.5l-1 1.5A9.9 9.9 0 0 0 18 22v-5.1a5.17 5.17 0 0 0-.83-10.9Z" />
        </svg>
        <blockquote className="testimonial-quote">
          Precisávamos aprimorar nossa operação, reduzindo a quantidade de processos repetitivos e ganhar eficiência e velocidade na gestão. A solução desenvolvida superou todas nossas expectativas.
        </blockquote>
        <div className="testimonial-author">
          <div className="testimonial-avatar">T</div>
          <div>
            <div className="testimonial-name">Textura Casa</div>
            <div className="testimonial-role">Cliente G3STOR desde 2021</div>
          </div>
        </div>
      </div>
    </section>
  );
}
