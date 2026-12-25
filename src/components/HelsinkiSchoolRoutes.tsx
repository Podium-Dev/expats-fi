import { PocketChecklist } from './PocketChecklist'
import './school-routes.css'

const english =
  'https://www.hel.fi/en/childhood-and-education/comprehensive-education/enrolling-and-applying-to-school/weighted-curriculum-and-comprehensive-education-in-different-languages/english-language-education'
const bilingual =
  'https://www.hel.fi/en/childhood-and-education/comprehensive-education/enrolling-and-applying-to-school/weighted-curriculum-and-comprehensive-education-in-different-languages/bilingual-education'
const questions = [
  {
    heading: 'Which year group?',
    body: 'Confirm the grade, first possible day and whether there is a place now.',
  },
  {
    heading: 'Which application?',
    body: 'Ask about the deadline, language test, proof of address and how to apply without Finnish bank credentials.',
  },
  {
    heading: 'Which school records?',
    body: 'Check which reports need translations and where to upload them securely.',
  },
  {
    heading: 'What support is available?',
    body: 'Ask about language teaching, learning support, after-school care and how to access Wilma.',
  },
  {
    heading: 'What should we budget for?',
    body: 'Check travel, activities and any tuition or application fees. Ask what happens if the move falls through.',
  },
  {
    heading: 'What is our backup?',
    body: 'Get the local school contact and agree when to follow up if a decision is still pending.',
  },
]

export function HelsinkiSchoolRoutes() {
  return (
    <>
      <a className="text-link" href="#checklist">
        Use checklist ↓
      </a>
      <div className="school-routes">
        <dl>
          <div>
            <dt>Local school</dt>
            <dd>
              The City assigns a place based on your address. For a mid-year arrival, ask about your nearest
              Finnish or Swedish school and{' '}
              <a href="https://www.hel.fi/en/childhood-and-education/comprehensive-education/enrolling-and-applying-to-school/preparatory-education">
                preparatory education
              </a>
              . Start here even if you are waiting for another decision.
            </dd>
          </div>
          <div>
            <dt>Teaching in English</dt>
            <dd>
              For grades 1–9, <a href={english}>continuous admission</a> depends on space, a language test and
              evidence of eligible English-medium schooling within the last 18 months. You can apply before
              moving. Check what Helsinki address evidence you need for the test. There are no regular tests
              in June or July.
            </dd>
          </div>
          <div>
            <dt>Finnish and English</dt>
            <dd>
              The <a href={bilingual}>bilingual route</a> has its own rules. Continuous applicants need
              qualifying Finnish–English bilingual schooling elsewhere in Finland in the past 12 months and a
              test in both languages. If coming from abroad, check the main and supplementary rounds.
            </dd>
          </div>
          <div>
            <dt>Short work assignment</dt>
            <dd>
              <a href={english}>Temporary admission at Ressu</a> is a separate option for some families
              staying up to two years. No English test. The City checks residence, citizenship, place of birth
              and language circumstances. Applications run year-round, except for joining grade 9 mid-year.
              Check every criterion before relying on this route.
            </dd>
          </div>
          <div>
            <dt>Fee-paying IB school</dt>
            <dd>
              The{' '}
              <a href="https://ishelsinki.fi/frequently-asked-questions/">International School of Helsinki</a>{' '}
              accepts rolling applications from early years (age four by 1 September) through grade 12. Ask
              about residence requirements, availability and total fees. Grades 9–12 involve interviews and
              may require an English assessment. Check the{' '}
              <a href="https://ishelsinki.fi/admissions-requirements/">records needed</a> with{' '}
              <a href="mailto:ISHadmissions@ishelsinki.fi">ISH admissions</a>.
            </dd>
          </div>
        </dl>
        <h3>Starting in August 2027</h3>
        <p>
          For Helsinki’s <a href={english}>English-language</a> and <a href={bilingual}>bilingual</a> places,
          apply <strong>5–17 January 2027 for grade 7</strong> or{' '}
          <strong>11–24 January 2027 for grade 1</strong>. Grade 1 tests are on 29 January for English and 1
          February for Finnish–English. Check the school’s own instructions for grade 7.
        </p>
        <p>
          Moving later? Ask <a href="mailto:eduguidance@hel.fi">eduguidance@hel.fi</a> about remaining places
          and supplementary admission. Keep documents and personal identifiers out of your first email. Ask
          for the secure application route.
        </p>
      </div>
      <PocketChecklist
        title="Helsinki school enquiry sheet"
        slug="schooling-in-helsinki"
        path="/family/schooling-in-helsinki/"
        items={questions}
      />
    </>
  )
}
