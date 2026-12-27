// Preview copy from main (9819ef1). Keep legal wording in sync.
import { Link, useLocation } from 'react-router-dom';
import LegalDocumentLayout from './LegalDocumentLayout';
import { siteHref } from './studioLinks';
import {
  LEGAL_ENTITY_PLACEHOLDER,
  LEGAL_ADDRESS_PLACEHOLDER,
  LEGAL_KVK_NUMBER,
  LEGAL_EFFECTIVE_DATE,
  TERMS_URL,
  SUPPORT_EMAIL,
  SUPPORT_MAILTO,
  SUPPORT_MAILTO_TITLE,
  PRIVACY_POLICY_PUBLIC_URL,
} from '../../config';

export default function PrivacyPolicy() {
  const { pathname } = useLocation();
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      meta={`Effective date: ${LEGAL_EFFECTIVE_DATE} · Last updated: 24 December 2026`}
      canonicalHref={PRIVACY_POLICY_PUBLIC_URL || undefined}
    >
      <section className="st-legal-section" aria-labelledby="p-intro">
        <h2 id="p-intro">1. Introduction and scope</h2>
        <p>
          This Privacy Policy (&quot;Policy&quot;) describes how {LEGAL_ENTITY_PLACEHOLDER} (&quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;) collects, uses, discloses, and otherwise processes information in
          connection with (a) the marketing website for Simple Screen Recorder (the &quot;Site&quot;), and (b) the
          Simple Screen Recorder browser extension distributed through the Chrome Web Store (the
          &quot;Extension&quot;). Together, the Site and Extension are referred to as the &quot;Services.&quot;
        </p>
        <p>
          By using the Services, you acknowledge that you have read this Policy. If you do not agree, do not use the
          Services. Capitalized terms used in this Policy and not defined here have the meaning given in our{' '}
          <Link to={siteHref(pathname, TERMS_URL)}>Terms of Service</Link>.
        </p>
        <p className="st-legal-note">
          <strong>Not legal advice.</strong> This Policy is provided for transparency. It does not create rights for
          third parties and is not a substitute for professional advice. Laws vary by jurisdiction; consult qualified
          counsel for obligations specific to your situation.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-controller">
        <h2 id="p-controller">2. Data controller and contact</h2>
        <p>
          For purposes of applicable data protection law, the controller responsible for personal data processed in
          connection with the Services is:
        </p>
        <ul>
          <li>
            <strong>Legal entity:</strong> {LEGAL_ENTITY_PLACEHOLDER}
          </li>
          <li>
            <strong>Address:</strong> {LEGAL_ADDRESS_PLACEHOLDER}
          </li>
          <li>
            <strong>KVK:</strong> {LEGAL_KVK_NUMBER} (Netherlands Chamber of Commerce)
          </li>
          <li>
            <strong>Email:</strong>{' '}
            <a href={SUPPORT_MAILTO} title={SUPPORT_MAILTO_TITLE}>
              {SUPPORT_EMAIL}
            </a>
          </li>
        </ul>
      </section>

      <section className="st-legal-section" aria-labelledby="p-summary">
        <h2 id="p-summary">3. Plain-language summary (non-binding)</h2>
        <p>
          Your recordings, camera and audio tracks, thumbnails, edits and pointer data stay on your device.
          The Extension processes and exports them locally. We receive feedback and Pro notification requests
          through Google Apps Script. Section 4 explains what each action sends, including in version 2.7.5.
          Visiting the Site and contacting support are separate from recording.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-collect">
        <h2 id="p-collect">4. Categories of information we may process</h2>
        <p>Depending on how you interact with us, we may process:</p>
        <ul>
          <li>
            <strong>Recording data.</strong> Sections 6 and 7 describe what Chrome captures and stores locally.
          </li>
          <li>
            <strong>Feedback.</strong> When you send a problem report, we receive your message, a negative feedback
            label and any email address you provide so we can investigate and reply. Please leave sensitive details
            out of your message.
          </li>
          <li>
            <strong>Pro notifications.</strong> When you sign up, we receive your email address, a signup event,
            the feature name (shareable links) and the displayed price to measure interest and send a launch notice.
            In version 2.7.5, opening the signup form also sends a click event with the feature and price, without
            your email. In the revised forms, opening or closing a form alone sends nothing.
          </li>
          <li>
            <strong>Delivery.</strong> These feedback and Pro events include the Extension version and time.
            Google processes the requests for us through Google Apps Script over HTTPS. The Extension attaches
            no recordings, audio, thumbnails or pointer coordinates. The review link opens the Chrome Web Store.
          </li>
          <li>
            <strong>Site usage and communications.</strong> If you email support, we process the content of your message
            and associated metadata (such as headers, timestamps). The Site may log technical data including IP address,
            user agent, referring URL, and pages viewed, consistent with our hosting or analytics configuration.
          </li>
          <li>
            <strong>Chrome Web Store / Google account data.</strong> Google may process information when you install or
            update the Extension. That processing is governed by Google&apos;s policies and your Google account
            settings. We do not control Google&apos;s processing.
          </li>
          <li>
            <strong>Optional features.</strong> If we introduce optional cloud or account-based features, we will describe
            what is collected and obtain consent or another lawful basis where required <strong>before</strong> those
            features process your content.
          </li>
        </ul>
      </section>

      <section className="st-legal-section" aria-labelledby="p-purposes">
        <h2 id="p-purposes">5. Purposes and legal bases (EEA, UK, and Netherlands)</h2>
        <p>
          Where the <strong>General Data Protection Regulation (EU) 2016/679 (&quot;GDPR&quot;)</strong> applies —
          including when you are in the <strong>Netherlands</strong> or elsewhere in the{' '}
          <strong>European Economic Area (EEA)</strong> — we process personal data on the bases listed below. In the
          Netherlands, the GDPR is supplemented by national rules, including the <strong>Uitvoeringswet AVG</strong>{' '}
          (Dutch GDPR implementation act) where relevant to enforcement and procedural aspects.
        </p>
        <p>Where the UK GDPR applies, we rely on comparable lawful bases under UK law.</p>
        <p>We rely on one or more of the following:</p>
        <ul>
          <li>
            <strong>Performance of a contract</strong> or pre-contractual steps (responding to your inquiries).
          </li>
          <li>
            <strong>Legitimate interests</strong> (operating and securing the Site, improving the Extension, fraud
            prevention, enforcing our terms, and communicating administrative notices), balanced against your rights.
          </li>
          <li>
            <strong>Consent</strong>, where required for non-essential cookies, marketing, or voluntary analytics.
          </li>
          <li>
            <strong>Legal obligation</strong> (tax, compliance, court orders).
          </li>
        </ul>
        <p>
          <strong>Processors.</strong> Where we use hosting, email, analytics, or similar providers, they act as{' '}
          <strong>processors</strong> on our instructions under Article 28 GDPR (or equivalent UK rules), unless they
          determine purposes and means as a separate controller (for example, Google for Chrome Web Store account
          processes).
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-local">
        <h2 id="p-local">6. Local processing by the Extension</h2>
        <p>
          You choose a tab, window or screen in Chrome. You can include available display audio, a microphone
          and a separate webcam track. If you have enabled a device and granted permission, the Extension may
          open it during setup for preview or preparation. Editing and encoding, including conversion with
          FFmpeg.wasm, run in your browser.
        </p>
        <p>
          For Auto Zoom, a page script can collect pointer positions, clicks, double-clicks and their timing
          from visible, focused top-level pages. A countdown can appear on multiple pages. For a tab or window,
          the Extension compares colored countdown markers with the shared video locally. If it cannot identify
          the source, it skips automatic tracking.
        </p>
        <ul>
          <li>Tab recording follows the identified tab across supported pages.</li>
          <li>Window recording can follow supported tabs as you switch within that Chrome window.</li>
          <li>Screen recording can include focused pages across Chrome windows. Tracking is disabled when
            Chrome reports an extended desktop.</li>
        </ul>
        <p>
          The script sends samples to the recorder on your device. It releases temporary batches after
          acknowledgment or when tracking stops. The saved timeline excludes events during pauses.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-permissions">
        <h2 id="p-permissions">7. Chrome permissions and storage</h2>
        <p>
          Access to HTTP and HTTPS pages and local files you allow in Chrome supports the countdown and Auto Zoom.
          The scripting permission initializes these features on already open tabs after installation or updates.
          Version 2.7.5 also requests tabs and activeTab access.
          The Extension uses tab identifiers to return you to the recorder or your previous tab, storage for settings
          and session state, and the downloads permission to save files you request. Revoking access can limit these features.
        </p>
        <p>
          The local library stores media in private browser storage and project details in IndexedDB, including
          timestamps, thumbnails, pointer history, timeline edits, camera layout, crop and export settings.
          Session storage holds recorder tab and document identifiers. A temporary identifier connects scripts
          to a recording until it stops or the session is cleaned up.
        </p>
        <p>
          Preferences, export count, feedback prompt status and Pro signup status stay in browser storage until
          changed or cleared. Version 2.7.5 can store a signup email locally. The updated recorder replaces it
          with a yes/no flag the next time it opens with storage available. This does not cancel a signup.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-sharing">
        <h2 id="p-sharing">8. Disclosure to third parties</h2>
        <p>We may share information with:</p>
        <ul>
          <li>
            <strong>Service providers</strong> who assist us (hosting, email delivery, security tooling), bound by
            confidentiality and processing terms.
          </li>
          <li>
            <strong>Authorities</strong> where required by law or to protect rights, safety, or property.
          </li>
          <li>
            <strong>Corporate transactions</strong> such as a merger, provided successors are bound by appropriate
            confidentiality and continuity obligations.
          </li>
        </ul>
        <p>We do not sell Extension user data or use it for advertising.</p>
        <p>
          Our use of information received from Google APIs complies with the{' '}
          <a href="https://developer.chrome.com/docs/webstore/program-policies/policies#limited-use">
            Chrome Web Store User Data Policy, including its Limited Use requirements
          </a>.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-retention">
        <h2 id="p-retention">9. Retention</h2>
        <p>
          Library projects have no scheduled expiry. You can delete them in the library. The Extension removes
          older projects first to keep up to 20 recordings and 500 MiB of media. Low storage can prevent saving.
          Export an oversized or unsaved recording before leaving the editor. Deleting a project does not remove
          files you downloaded. Clearing browser data or uninstalling the Extension can erase local projects.
        </p>
        <p>
          We keep feedback and support messages as needed to investigate issues and respond, and Pro details
          as needed to assess interest and send the requested notice, unless the law requires longer retention.
          We rotate Site logs according to security needs. Clearing local data does not delete submissions.
          Email us using Section 2 to cancel a notification or request deletion of submitted information.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-security">
        <h2 id="p-security">10. Security</h2>
        <p>
          We implement reasonable administrative, technical, and organizational measures designed to protect information
          we process. No method of transmission or storage is completely secure; you use the Services at your own risk
          subject to our Terms.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-transfers">
        <h2 id="p-transfers">11. International transfers</h2>
        <p>
          If you access the Services from outside the country where we operate, your information may be transferred across
          borders. For transfers from the EEA (including the Netherlands) or the UK to countries not subject to an{' '}
          <strong>adequacy decision</strong>, we use appropriate safeguards under GDPR Chapter V / UK GDPR (for example,{' '}
          <strong>Standard Contractual Clauses</strong> approved by the European Commission or UK ICO, plus supplementary
          measures where required). Contact us for more detail on transfers relevant to you.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-rights">
        <h2 id="p-rights">12. Your privacy rights</h2>
        <p>
          Depending on your location, you may have the right of <strong>access</strong>, <strong>rectification</strong>,{' '}
          <strong>erasure</strong>, <strong>restriction</strong> of processing, <strong>data portability</strong>, and to{' '}
          <strong>object</strong> to certain processing, including in some contexts to object to processing based on
          legitimate interests. Where processing is based on consent, you may <strong>withdraw consent</strong> at any
          time without affecting the lawfulness of processing before withdrawal. To exercise rights, contact us using the
          email in Section 2. We may verify your request as permitted by law.
        </p>
        <p>
          <strong>Netherlands and EEA.</strong> If you are in the Netherlands or another EEA country, you also have the
          right to lodge a complaint with a <strong>supervisory authority</strong>. The Dutch supervisory authority is the{' '}
          <strong>Autoriteit Persoonsgegevens (AP)</strong>, Postbus 93374, 2509 AJ Den Haag, Netherlands —{' '}
          <a href="https://www.autoriteitpersoonsgegevens.nl">autoriteitpersoonsgegevens.nl</a>. You may instead contact the
          supervisory authority in your habitual residence or place of work.
        </p>
        <p>
          <strong>Automated decision-making (Article 22 GDPR).</strong> We do not make decisions based solely on automated
          processing, including profiling, which produce legal or similarly significant effects concerning you.
        </p>
        <p>
          <strong>California.</strong> California residents may have additional rights under the CCPA/CPRA (including
          knowing, deleting, and opting out of certain sharing). We describe our practices in this Policy; submit requests
          via the contact channel on the Site.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-children">
        <h2 id="p-children">13. Children</h2>
        <p>
          The Services are not directed to children under 16 (or the age required in your jurisdiction). We do not
          knowingly collect personal information from children. If you believe we have received such information, contact
          us and we will take appropriate steps to delete it.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-cookies">
        <h2 id="p-cookies">14. Cookies and similar technologies (Site)</h2>
        <p>
          We may use strictly necessary cookies for Site operation. Where we use optional analytics or marketing cookies,
          we will seek consent if required by law. You can control cookies through your browser settings.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-changes">
        <h2 id="p-changes">15. Changes to this Policy</h2>
        <p>
          We may update this Policy from time to time. We will post the revised version with an updated effective date.
          If changes are material and legally required, we will provide additional notice. Continued use after the effective
          date constitutes acceptance unless applicable law requires express consent.
        </p>
      </section>

      <section className="st-legal-section" aria-labelledby="p-contact">
        <h2 id="p-contact">16. How to contact us</h2>
        <p>
          Questions about this Policy or your personal data:{' '}
          <a href={SUPPORT_MAILTO} title={SUPPORT_MAILTO_TITLE}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
