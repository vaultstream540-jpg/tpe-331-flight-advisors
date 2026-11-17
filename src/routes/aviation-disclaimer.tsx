import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { COMPLIANCE_NOTE } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/aviation-disclaimer")({
  head: () => pageHead("Aviation Advisory Disclaimer | TPE 331 CONSULTING", "Important limits of TPE 331 website information, remote advice and pre-purchase consultation, including FAA authority and aircraft safety responsibilities."),
  component: AviationDisclaimerPage,
});

function AviationDisclaimerPage() {
  return (
    <LegalPage title="Aviation Advisory Disclaimer" intro="Technical information needs to be considered in the context of the specific aircraft, engine, records and applicable requirements. General website content is not an approval to operate or maintain an aircraft.">
      <section><h2>General information, not maintenance instructions</h2><p>Website service descriptions and Q&amp;A responses explain the consulting services available. They do not replace current manufacturer maintenance manuals, approved data, airworthiness directives, operating limitations or instructions from appropriately authorized personnel.</p><p>Do not use general website information or AI responses to select engine settings, perform adjustments or rigging, diagnose a safety-critical fault, or decide whether an aircraft is safe to fly.</p></section>
      <section><h2>Professional credentials and authorization</h2><p>{COMPLIANCE_NOTE}</p><p>A consultation, website answer or booking confirmation is not a maintenance release, logbook approval, return-to-service authorization or airworthiness determination. Any such action requires the appropriate authority, work, inspection and documentation.</p></section>
      <section><h2>Remote advice has practical limits</h2><p>Remote technical consultation relies on the accuracy and completeness of the records, photographs, measurements and observations supplied. Some conditions cannot be evaluated remotely. Direct examination, additional testing or referral to an appropriately authorized maintenance provider may be needed.</p><p>Do not operate an aircraft with an unresolved safety concern on the strength of a remote discussion. Use the applicable operating procedures and consult qualified, authorized personnel.</p></section>
      <section><h2>Pre-purchase and engine-condition assessments</h2><p>Pre-purchase consultation and engine-condition evaluation depend on the agreed scope and information available at the time. They cannot establish every hidden condition or guarantee future reliability, performance, service life or purchase value.</p><p>Prospective buyers should clarify the assessment scope, records reviewed and any inspection limitations directly before relying on findings for a purchase decision.</p></section>
      <section><h2>Owner and operator responsibilities</h2><p>Owners, operators and persons performing maintenance must meet the responsibilities that apply to them, including required inspections, records, operating limitations and authorized maintenance. International engagements also need to account for the requirements of the aircraft's registration and the location of the work.</p><p>Availability for international consultation does not imply approval by a foreign aviation authority.</p></section>
      <section><h2>AI answers and urgent concerns</h2><p>The Q&amp;A helper is intended for general service questions, can make mistakes and does not provide live safety monitoring or emergency assistance. It is not a substitute for aircraft-specific professional advice.</p><p>For a consultation request, use the <Link to="/contact">enquiry form</Link>. For an immediate aviation safety concern, follow the applicable emergency or operating procedures and contact the appropriate authorized personnel or emergency service rather than waiting for a website response.</p></section>
    </LegalPage>
  );
}