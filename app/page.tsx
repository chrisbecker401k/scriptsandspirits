import Image from "next/image";
import { firstUpcomingEvent, formatEventDate, getSiteContent } from "@/lib/siteData";

export const dynamic = "force-dynamic";

const rhythm = [
  {
    label: "Read",
    title: "Scripture at the center",
    copy: "Each gathering begins with the biblical and theological claims on the table.",
  },
  {
    label: "Pour",
    title: "Cocktail bar hospitality",
    copy: "We meet in thoughtful bars where a good drink can make space for better conversation.",
  },
  {
    label: "Reflect",
    title: "Conversation that lingers",
    copy: "Conversation makes room for conviction, doubt, laughter, and practical wisdom.",
  },
];

const pastConversations = [
  {
    title: "Trinitarian Theology",
    description:
      "A conversation on the Christian confession of one God in three persons and why the doctrine matters for worship and daily life.",
  },
  {
    title: "The Nature of the Atonement",
    description:
      "A conversation on what it means that Christ died for our sins and what the cross accomplished.",
  },
];

export default async function Home() {
  const content = await getSiteContent();
  const nextEvent = firstUpcomingEvent(content.events);
  const today = new Date().toISOString().slice(0, 10);
  const pastEvents = content.events
    .filter((event) => event.date && event.date < today)
    .map((event) => ({ title: event.title, description: event.description }));
  const conversations = [...pastEvents, ...pastConversations].filter(
    (conversation, index, all) => all.findIndex((entry) => entry.title === conversation.title) === index,
  );
  const gatheringImages = content.carousel.length > 0 ? content.carousel : [];
  const details = nextEvent
    ? [
        formatEventDate(nextEvent.date),
        nextEvent.time,
        nextEvent.location,
        `Topic: ${nextEvent.topic}`,
      ].filter(Boolean)
    : [];
  const rsvpUrl = nextEvent?.rsvpUrl;

  return (
    <main className="site-shell">
      <section className="hero" id="top" aria-label="Scripts and Spirits">
        <div className="hero-media" aria-hidden="true" />
        <header className="site-header" aria-label="Primary navigation">
          <a className="brand-lockup" href="#top" aria-label="Scripts and Spirits home">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>Scripts &amp; Spirits</span>
          </a>
          <nav>
            <a href="#rhythm">Rhythm</a>
            <a href="#study">Study</a>
            <a href="#past">Past Conversations</a>
            <a href="#rsvp">RSVP</a>
          </nav>
        </header>

        <div className="hero-content">
          <p className="eyebrow">A Bible study around the table</p>
          <h1>Scripts &amp; Spirits</h1>
          <p className="hero-copy">
            A men&apos;s Bible study gathering in cocktail bars for honest,
            thoughtful conversation about Scripture, theology, and the
            Christian life.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            {rsvpUrl ? (
              <a className="button primary" href={rsvpUrl} target="_blank" rel="noreferrer">
                View Details &amp; RSVP
              </a>
            ) : null}
            <a className="button secondary" href="#rhythm">
              See the Rhythm
            </a>
          </div>
        </div>
      </section>

      <section className="intro-band" aria-label="Invitation">
        <div>
          <p className="kicker">Sacred text. Spirited conversation.</p>
          <h2>Faithful conversation without pretending the hard questions are easy.</h2>
        </div>
        <p>
          Scripts &amp; Spirits brings the warmth of a table and the candor of a
          late-night conversation to Bible study: attentive reading, theological
          seriousness, and questions that are allowed to breathe.
        </p>
      </section>

      <section className="section rhythm-section" id="rhythm">
        <div className="section-heading">
          <p className="kicker">The rhythm</p>
          <h2>Every night keeps the focus simple.</h2>
        </div>
        <div className="rhythm-grid">
          {rhythm.map((item) => (
            <article className="rhythm-card" key={item.label}>
              <p>{item.label}</p>
              <h3>{item.title}</h3>
              <span aria-hidden="true" />
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="study-panel" id="study">
        <div className="study-art" aria-hidden="true">
          <div className="book-symbol">
            <span />
            <span />
          </div>
          <div className="glass-symbol">
            <span />
          </div>
        </div>
        <div className="study-copy">
          <p className="kicker">Next study</p>
          <h2>{nextEvent?.title ?? "Next gathering"}.</h2>
          <p>
            {nextEvent
              ? `Join us at ${nextEvent.location} where we'll discuss ${nextEvent.topic}: ${nextEvent.description}`
              : "The next Scripts & Spirits gathering will be announced soon."}
          </p>
          <ul>
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section past-section" id="past" aria-label="Past conversations">
        <div className="section-heading">
          <p className="kicker">Past conversations</p>
          <h2>Conversations we&apos;ve already carried around the table.</h2>
        </div>
        <div className="past-list">
          {conversations.map((conversation) => (
            <article className="rhythm-card" key={conversation.title}>
              <p>Past conversation</p>
              <h3>{conversation.title}</h3>
              <span aria-hidden="true" />
              <p>{conversation.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section photo-section" aria-label="Scripts and Spirits gathering photo">
        <div className="section-heading">
          <p className="kicker">Around the table</p>
          <h2>Good drinks, better conversation.</h2>
        </div>
        <figure
          className="gathering-photo"
          style={{
            margin: 0,
            overflow: "hidden",
            border: "1px solid var(--line)",
            borderRadius: 8,
            background: "#0c1414",
            boxShadow: "0 24px 80px rgba(0, 0, 0, 0.28)",
          }}
        >
          <div className="photo-rotator">
            {gatheringImages.map((image, index) => (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1160px) calc(100vw - 40px), 1120px"
                className={index === 0 ? "active" : undefined}
                style={
                  gatheringImages.length === 4
                    ? { animationName: "photo-fade-four", animationDuration: "24s", animationDelay: `-${((4 - index) % 4) * 6}s` }
                    : gatheringImages.length === 3
                      ? { animationName: "photo-fade-three", animationDuration: "18s", animationDelay: `-${((3 - index) % 3) * 6}s` }
                      : undefined
                }
                key={image.src}
              />
            ))}
          </div>
        </figure>
      </section>

      <section className="rsvp-section" id="rsvp">
        <div className="rsvp-copy">
          <p className="kicker">Join the table</p>
          <h2>Come ready to think, listen, and speak honestly.</h2>
          <p>
            {nextEvent
              ? `RSVP for our ${nextEvent.title} gathering at ${nextEvent.location}. Bring a Bible, order what you like, and expect a serious conversation without performance.`
              : "The next date is being planned. Check back for details about our next gathering."}
          </p>
        </div>
        {rsvpUrl ? (
          <a className="button primary" href={rsvpUrl} target="_blank" rel="noreferrer">
            View Details &amp; RSVP
          </a>
        ) : null}
      </section>
    </main>
  );
}
