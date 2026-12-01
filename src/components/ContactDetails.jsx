import React from 'react';
import { Link } from 'react-router-dom';
import {
  CONTACT_HOURS,
  CRISIS_NOTE_INTRO,
  CRISIS_NOTE_ITEMS,
  TERMS_PATH,
} from '../data/contactDetails';
import { CONTACT_PATH } from '../data/contactPage';
import './contactDetails.css';

function CrisisNote() {
  return (
    <div className="contact-details__crisis">
      <p className="contact-details__crisis-intro">{CRISIS_NOTE_INTRO}</p>
      <ul className="contact-details__crisis-list">
        {CRISIS_NOTE_ITEMS.map((parts, itemIndex) => (
          <li key={itemIndex}>
            {parts.map((part, index) => {
              if (typeof part === 'string') {
                return <React.Fragment key={index}>{part}</React.Fragment>;
              }
              const href = part.sms ? `sms:${part.sms}` : `tel:${part.tel}`;
              return (
                <a key={index} href={href}>
                  {part.text}
                </a>
              );
            })}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Shared contact strip for the footer and /contact aside.
 * - footer: one compact line with Contact Us, opening hours and Terms
 * - aside: emergency warning + Terms (no email; people should use the form)
 */
export default function ContactDetails({ variant = 'footer', headingId }) {
  if (variant === 'footer') {
    return (
      <section
        className="contact-details contact-details--footer"
        aria-labelledby={headingId}
      >
        <p className="contact-details__summary" id={headingId}>
          <Link to={CONTACT_PATH}>Contact Us</Link>. Opening hours: {CONTACT_HOURS}. Read our{' '}
          <Link to={TERMS_PATH}>Terms and Conditions</Link>.
        </p>
      </section>
    );
  }

  return (
    <section
      className="contact-details contact-details--aside"
      aria-labelledby={headingId}
    >
      <h2 className="contact-details__title" id={headingId}>
        Important
      </h2>

      <CrisisNote />

      <p className="contact-details__terms">
        Read our <Link to={TERMS_PATH}>Terms and Conditions</Link>.
      </p>
    </section>
  );
}
