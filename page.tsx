import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Download,
  FileCheck2,
  Hospital,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const googleFormUrl = "GOOGLE_FORM_URL_HERE";

export default function Home() {
  return (
    <main>
      <header className="header">
        <nav className="nav">
          <div className="brand">EUMC Shoulder Observership Portal</div>
          <div className="navLinks">
            <a href="#program">Program</a>
            <a href="#apply">Apply</a>
            <a href="#guide">Observer Guide</a>
            <a href="#faq">FAQ</a>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div className="wrap heroGrid">
          <div>
            <div className="eyebrow">
              <Hospital size={16} />
              Ewha Womans University Seoul Hospital
            </div>
            <h1>International Shoulder Observership</h1>
            <p>
              General information for international doctors invited to apply for an observership
              under Professor Sang-Jin Shin.
            </p>
            <div className="heroActions">
              <a className="button buttonPrimary" href="#apply">
                How to Apply <ArrowRight size={18} />
              </a>
              <a className="button buttonGhost" href={googleFormUrl}>
                Application Form
              </a>
            </div>
          </div>

          <div className="heroPanel">
            <h3>At a glance</h3>
            <div className="heroStat">
              <span>Program type</span>
              <strong>Observership</strong>
            </div>
            <div className="heroStat">
              <span>Primary focus</span>
              <strong>Shoulder surgery</strong>
            </div>
            <div className="heroStat">
              <span>Maximum duration</span>
              <strong>Up to 3 months</strong>
            </div>
            <div className="heroStat">
              <span>Certificate</span>
              <strong>Provided</strong>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className="section">
        <div className="wrap">
          <div className="sectionHeader">
            <h2>Program Information</h2>
            <p className="lead">
              This program is designed for international orthopedic surgeons who wish to observe
              shoulder outpatient clinics, operations, and academic discussion.
            </p>
          </div>

          <div className="grid3">
            <div className="card">
              <div className="iconCircle"><Stethoscope size={22} /></div>
              <h3>Observation only</h3>
              <p>
                Due to Korean medical regulations, overseas doctors without a Korean medical
                license cannot scrub in or directly participate in surgical procedures.
              </p>
            </div>
            <div className="card">
              <div className="iconCircle"><CalendarDays size={22} /></div>
              <h3>Duration</h3>
              <p>
                The maximum observership period is generally up to 3 months. Short-term visits may
                also be considered depending on Professor Shin’s schedule.
              </p>
            </div>
            <div className="card">
              <div className="iconCircle"><BadgeCheck size={22} /></div>
              <h3>Certificate</h3>
              <p>
                An official certificate of completion can be provided at the end of the
                observership.
              </p>
            </div>
          </div>

          <div className="grid2" style={{ marginTop: 18 }}>
            <div className="card">
              <h3>Weekly schedule</h3>
              <ul>
                <li>Monday: Full-day outpatient clinic</li>
                <li>Tuesday: Full-day surgery</li>
                <li>Wednesday: Morning outpatient clinic / afternoon free</li>
                <li>Thursday: Full-day surgery</li>
                <li>Friday: Usually free or academic activities</li>
              </ul>
            </div>
            <div className="card">
              <h3>Common shoulder cases</h3>
              <div className="pills">
                <span className="pill">Rotator cuff repair</span>
                <span className="pill">Reverse shoulder arthroplasty</span>
                <span className="pill">Anatomic TSA</span>
                <span className="pill">Instability</span>
                <span className="pill">Biceps pathology</span>
                <span className="pill">Frozen shoulder</span>
                <span className="pill">Calcific tendinitis</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: 18 }}>
            <div className="iconCircle"><BookOpen size={22} /></div>
            <h3>Recommended preparation</h3>
            <p>
              Before your visit, we recommend reviewing Professor Shin’s textbook chapters,
              representative papers, and basic concepts of shoulder arthroscopy, rotator cuff
              disease, shoulder instability, and shoulder arthroplasty.
            </p>
          </div>
        </div>
      </section>

      <section id="apply" className="section sectionSoft">
        <div className="wrap">
          <div className="sectionHeader">
            <h2>Apply</h2>
            <p className="lead">
              Please review the application process before submitting your application form. Official documents will be requested individually after schedule discussion.
            </p>
          </div>

          <div className="timeline">
            <div className="step">
              <div>
                <h3>Contact and schedule discussion</h3>
                <p>
                  Applicants usually contact Professor Shin first. Preferred period, duration, and
                  accommodation plan will be discussed.
                </p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Accommodation confirmation</h3>
                <p>
                  If department-provided accommodation is requested, availability must be checked.
                  If you arrange your own accommodation, the visit period may be more flexible, but
                  Professor Shin’s schedule must still be confirmed.
                </p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>International Healthcare Team</h3>
                <p>
                  After the schedule is confirmed, applicant information will be shared with the
                  Global Healthcare and Medical System team for the official administrative process.
                </p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Required documents</h3>
                <p>
                  The International Healthcare Team will request official documents needed for
                  invitation letter issuance.
                </p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Security Oath and department application</h3>
                <p>
                  Applicants must sign the Security Oath. The department will prepare the medical
                  training application and plan.
                </p>
              </div>
            </div>
            <div className="step">
              <div>
                <h3>Invitation letter</h3>
                <p>
                  After review by the International Healthcare Team and Education & Training
                  Department, the official invitation letter will be issued.
                </p>
              </div>
            </div>
          </div>

          <div className="grid2" style={{ marginTop: 24 }}>
            <div className="card">
              <div className="iconCircle"><FileCheck2 size={22} /></div>
              <h3>Required documents</h3>
              <ul>
                <li>Letter of Approval and Recommendation</li>
                <li>EUMC Medical Training Application Form</li>
                <li>Vaccination and tuberculosis screening confirmation</li>
                <li>Doctor’s license</li>
                <li>Copy of passport</li>
                <li>Signed Security Oath</li>
              </ul>
            </div>

            <div className="card">
              <div className="iconCircle"><Download size={22} /></div>
              <h3>Administrative documents</h3>
              <p>
                Required administrative documents will be requested and shared individually by the
                International Healthcare Team after schedule confirmation. Sensitive documents are
                not provided through this public webpage.
              </p>
              <div className="downloadList">
                <div className="downloadItem">
                  <div><strong>Security Oath</strong><br /><span>Shared individually after preliminary approval</span></div>
                  <span>By email</span>
                </div>
                <div className="downloadItem">
                  <div><strong>Medical Training Application</strong><br /><span>Handled through the administrative office</span></div>
                  <span>By email</span>
                </div>
                <div className="downloadItem">
                  <div><strong>Visa-related documents</strong><br /><span>Provided only when required for approved visitors</span></div>
                  <span>By email</span>
                </div>
              </div>
            </div>
          </div>

          <div className="notice" style={{ marginTop: 24 }}>
            <strong>Application Form</strong><br />
            The application form link will be connected here. Please submit the form only after reviewing the program information and application process.
          </div>
        </div>
      </section>

      <section id="guide" className="section">
        <div className="wrap">
          <div className="sectionHeader">
            <h2>Observer Guide</h2>
            <p className="lead">
              Please read the relevant guide before your arrival.
            </p>
          </div>

          <div className="grid2">
            <div className="card">
              <div className="iconCircle"><MapPin size={22} /></div>
              <h3>Short-term visitors</h3>
              <ul>
                <li>Hospital location will be provided after schedule confirmation</li>
                <li>Detailed first-day meeting point will be provided after final approval</li>
                <li>Clinic and operating room access will be arranged by the department</li>
                <li>Access badge and gown information will be provided individually before arrival</li>
              </ul>
            </div>
            <div className="card">
              <div className="iconCircle"><ShieldCheck size={22} /></div>
              <h3>Long-term fellows</h3>
              <ul>
                <li>Department-provided accommodation is limited and subject to availability</li>
                <li>Self-arranged accommodation is possible, including hotels or short-term rentals near the hospital</li>
                <li>Detailed accommodation instructions, if applicable, will be shared only with confirmed observers</li>
                <li>Access badge and gown must be returned at the end of the observership</li>
              </ul>
            </div>
          </div>

          <div className="card" style={{ marginTop: 18 }}>
            <h3>Accommodation</h3>
            <p>
              Department-provided accommodation is limited and often fully booked. If you arrange
              your own accommodation, you may consider hotels or short-term rentals near the hospital.
              Specific private accommodation details are shared only after confirmation.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className="section sectionSoft">
        <div className="wrap">
          <div className="sectionHeader">
            <h2>FAQ</h2>
            <p className="lead">Common questions before applying or visiting.</p>
          </div>

          <div className="faq">
            <details open>
              <summary>Can I scrub in or participate in surgery?</summary>
              <p>No. This is an observership program. Overseas doctors without a Korean medical license cannot scrub in or directly participate in surgery.</p>
            </details>
            <details>
              <summary>Will I receive a certificate?</summary>
              <p>Yes. An official certificate of completion can be provided at the end of the observership.</p>
            </details>
            <details>
              <summary>What is the maximum duration?</summary>
              <p>The maximum observership period is generally up to 3 months.</p>
            </details>
            <details>
              <summary>Is accommodation provided?</summary>
              <p>A single studio room may be provided depending on availability, but it is often fully booked. Self-arranged accommodation is also possible.</p>
            </details>
            <details>
              <summary>What can I learn during the observership?</summary>
              <p>The main value is observing Professor Shin’s decision-making, treatment philosophy, outpatient evaluation, surgical planning, and a wide range of shoulder cases.</p>
            </details>
            <details>
              <summary>Can I participate in research?</summary>
              <p>Research discussion may be possible depending on ongoing projects and Professor Shin’s schedule.</p>
            </details>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footerGrid">
          <div>
            <strong>EUMC Shoulder Observership Portal</strong><br />
            Ewha Womans University Seoul Hospital
          </div>
          <div>
            260 Gonghang-daero, Gangseo-gu, Seoul, Republic of Korea
          </div>
        </div>
      </footer>
    </main>
  );
}
