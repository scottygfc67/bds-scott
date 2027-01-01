import { ArrowRight, Check, CheckCircle, CalendarDays } from "lucide-react";
import type { Sector } from "./sectors";
import s from "./Industry.module.css";

// Two self-contained states per preview. The controls only switch examples.
const demos = {
  plumbers: [
    "A call or a quote?",
    "A customer can choose the right contact route before writing out their job.",
    "Request type",
    "Leak",
    "Refit",
    "Repair request",
    "Call during opening hours",
    "Postcode and issue",
    "Planned installation",
    "Request an estimate",
    "Photos and preferred dates",
  ],
  electricians: [
    "Start with the property.",
    "A homeowner and a facilities manager need different questions. The enquiry adapts to the work you take on.",
    "Property type",
    "Home",
    "Commercial",
    "House inspection",
    "Property postcode",
    "Number of bedrooms",
    "Site inspection",
    "Site contact",
    "Access arrangements",
  ],
  roofers: [
    "What does the surveyor need?",
    "The customer can flag the kind of work they need. Your team receives relevant details ready for a site visit.",
    "Survey brief",
    "Repair",
    "New roof",
    "Roof repair",
    "Location of damage",
    "Photo from ground level",
    "Roof replacement",
    "Property type",
    "Approximate age of roof",
  ],
  restaurants: [
    "A menu that changes with the kitchen.",
    "A guest can switch between sittings on their phone. Your team can update each menu without uploading another PDF.",
    "Sample menu",
    "Lunch",
    "Dinner",
    "Lunch · 12–3",
    "Leek soup  /  £6",
    "Crab toast  /  £12",
    "Dinner · 6–9",
    "Roast hake  /  £22",
    "Lemon tart  /  £8",
  ],
  "estate-agents": [
    "A listing with a life cycle.",
    "When a sale is agreed, the property stays visible and enquiries can move to similar homes. Feed support depends on your property software.",
    "The Courtyard",
    "For sale",
    "Sale agreed",
    "Three bedrooms",
    "Two bathrooms",
    "Request a viewing",
    "Sale agreed",
    "View similar homes",
    "Register buyer interest",
  ],
  charities: [
    "Two ways to get involved.",
    "Show supporters how their time or a contribution can help. Keep the route to request support visible throughout.",
    "Support options",
    "Volunteer",
    "Donate",
    "Give your time",
    "Weekend roles",
    "Register interest",
    "Make a donation",
    "One-off or monthly",
    "Continue to donation provider",
  ],
  dentists: [
    "A simpler first appointment.",
    "The practice can give new and returning patients different instructions before asking for any personal details.",
    "Patient information",
    "New patient",
    "Returning",
    "First visit",
    "Check registration options",
    "Contact reception",
    "Existing patient",
    "Find appointment details",
    "Manage a booking",
  ],
  solicitors: [
    "Who should take the call?",
    "A law firm website can guide a visitor to the right practice team before any confidential documents change hands.",
    "Find a team",
    "Property",
    "Business",
    "Residential property",
    "Buying or selling",
    "Request a call",
    "Commercial team",
    "Contracts and agreements",
    "Arrange an introduction",
  ],
  startups: [
    "A launch page that can evolve.",
    "Keep the same URL as your product moves from a waiting list to a live demo. Change the next step to match what you can offer.",
    "Product stage",
    "Early access",
    "Live",
    "Join the waiting list",
    "Email address",
    "Get launch updates",
    "Book a product demo",
    "Choose a time",
    "Receive calendar invite",
  ],
  accountants: [
    "Make the first meeting relevant.",
    "Business structure shapes the questions your team asks. Keep financial records in your existing secure system.",
    "Client type",
    "Sole trader",
    "Company",
    "Sole trader",
    "Bookkeeping needs",
    "Self Assessment support",
    "Limited company",
    "Year-end accounts",
    "Payroll requirements",
  ],
} as const;

export function Example({ id }: { id: Sector }) {
  if (!(id in demos)) return null;
  const [heading, body, caption, first, second, ...items] =
    demos[id as keyof typeof demos];
  return (
    <section className={s.case}>
      <div className={s.wrap + " " + s.split}>
        <div>
          <small>Interactive example</small>
          <h2>{heading}</h2>
          <p>{body}</p>
        </div>
        <fieldset className={s.demo} data-demo={id}>
          <legend>{caption}</legend>
          {[first, second].map((tab, index) => (
            <div key={tab}>
              <input
                type="radio"
                id={"choice-" + index}
                name="example"
                defaultChecked={!index}
              />
              <label htmlFor={"choice-" + index}>{tab}</label>
              <div className={s.result}>
                <strong>{items[3 * index]}</strong>
                <span>
                  <CheckCircle />
                  {items[3 * index + 1]}
                </span>
                <span>
                  {id === "restaurants" ? (
                    <Check />
                  ) : id === "dentists" ? (
                    <CalendarDays />
                  ) : (
                    <ArrowRight />
                  )}
                  {items[3 * index + 2]}
                </span>
              </div>
            </div>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
