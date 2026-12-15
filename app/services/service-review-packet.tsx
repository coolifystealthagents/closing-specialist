import data from './service-review-content.json';

type ClosingReview = {
  title: string;
  setup: string;
  fields: string[];
  review: string;
  question: string;
  answer: string;
  scenario: string;
  deliverable: string;
  nextReview: string;
  followUp: {
    question: string;
    answer: string;
  };
  nextQuestion: {
    question: string;
    answer: string;
  };
};

const reviews: Readonly<Partial<Record<string, ClosingReview>>> = data;

export function ServiceReviewPacket({ slug, className }: { slug: string; className?: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <section id="review-packet" data-closing-stage="checklist" className={className} aria-labelledby="review-packet-title">
      <div className="closing-review-packet">
        <header className="closing-review-setup">
          <p className="closing-review-label">First assignment</p>
          <h2 id="review-packet-title">{review.title}</h2>
          <p>{review.setup}</p>
          <p data-closing-scenario="">{review.scenario}</p>
        </header>
        <div className="closing-review-grid">
          <div className="closing-review-checklist">
            <h3>What to record</h3>
            <ul>
              {review.fields.map((field) => <li key={field}>{field}</li>)}
            </ul>
          </div>
          <div className="closing-review-reviewer">
            <h3>How to review the handoff</h3>
            <p>{review.review}</p>
            <p data-closing-deliverable="">{review.deliverable}</p>
            <p data-closing-next-review="">{review.nextReview}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceReviewQuestion({ slug }: { slug: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <>
      <details data-service-review-question="">
        <summary>{review.question}</summary>
        <p>{review.answer}</p>
      </details>
      <details data-service-follow-up="">
        <summary>{review.followUp.question}</summary>
        <p>{review.followUp.answer}</p>
      </details>
      <details data-closing-next-question="">
        <summary>{review.nextQuestion.question}</summary>
        <p>{review.nextQuestion.answer}</p>
      </details>
    </>
  );
}
