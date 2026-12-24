import {
  type FormEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Check, Clock3, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { formatPrice } from "../data/packages";
import { site } from "../data/content";
import { cx } from "../styles";
import type { TourPackage } from "../types";
import { assetUrl } from "../utils/assetUrl";
import {
  enquiryMessage,
  estimateTotal,
  rateFor,
  rateUnit,
  whatsappUrl,
  type RateType,
} from "../utils/enquiry";

const travellerOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

const PackageDialog = ({
  item,
  couple,
  onClose,
}: {
  item: TourPackage;
  couple: boolean;
  onClose: () => void;
}) => {
  const [flights, setFlights] = useState(false);
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [customise, setCustomise] = useState(false);
  const [requests, setRequests] = useState("");
  const [formVisible, setFormVisible] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);

  const rate: RateType = couple ? "couple" : flights ? "flights" : "land";
  const price = rateFor(item, rate);
  const total = estimateTotal(item, rate, travellers);
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // Layout cleanup runs before removal, so closing can return focus to the card.
  useLayoutEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    if (element && !element.open) element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!form.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) =>
      setFormVisible(entry.isIntersecting),
    );
    observer.observe(form.current);
    return () => observer.disconnect();
  }, []);

  const enquire = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.open(
      whatsappUrl(
        enquiryMessage({ item, rate, date, travellers, customise, requests }),
      ),
      "_blank",
      "noopener,noreferrer",
    );
  };

  const priceText = (
    <>
      <strong className="currency-amount">{formatPrice(price)}</strong>
      {price != null && <span>{rateUnit(rate)}</span>}
    </>
  );

  return (
    <dialog
      className={cx("package-dialog")}
      ref={dialog}
      aria-labelledby="package-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div className={cx("dialog-close-row")}>
        <button
          type="button"
          className={cx("dialog-close")}
          onClick={onClose}
          aria-label="Close trip details"
        >
          <X size={20} />
        </button>
      </div>
      <img
        className={cx("dialog-cover")}
        src={assetUrl(item.image)}
        alt={item.alt}
      />
      <div className={cx("dialog-layout")}>
        <div className={cx("dialog-details")}>
          <p className={cx("dialog-facts")}>
            <span>
              <MapPin size={16} /> {item.destination}
            </span>
            <span>
              <Clock3 size={16} /> {item.days} days / {item.nights} nights
            </span>
          </p>
          <h2 id="package-dialog-title">{item.title}</h2>
          <p>{item.fullDescription || item.description}</p>
          <ul className={cx("dialog-features")}>
            {item.features.map((feature) => (
              <li key={feature}>
                <Check size={16} /> {feature}
              </li>
            ))}
          </ul>
          <h3>Day by day</h3>
          <ol className={cx("package-timeline")}>
            {item.itinerary.map((day, index) => (
              <li key={day.title}>
                <span>Day {index + 1}</span>
                <h4>{day.title}</h4>
                <p>{day.text}</p>
              </li>
            ))}
          </ol>
          <h3>Good to know</h3>
          <p>
            Prices are starting rates. We confirm stays, inclusions, taxes and
            any extra charges in your quote before you book. Flights and
            optional activities are included only where stated.
          </p>
          {item.rateNote && <p>{item.rateNote}</p>}
        </div>

        <form
          ref={form}
          className={cx("package-enquiry")}
          onSubmit={enquire}
          aria-label="Enquire about this trip"
        >
          <div className={cx("enquiry-price")}>
            <small>{price == null ? "Price" : "Starting from"}</small>
            <div>{priceText}</div>
          </div>
          {!couple && item.flightIncludedPrice != null && (
            <div
              className={cx("flight-options")}
              role="group"
              aria-label="Flight option"
            >
              <button
                type="button"
                aria-pressed={!flights}
                onClick={() => setFlights(false)}
              >
                Without flights
              </button>
              <button
                type="button"
                aria-pressed={flights}
                onClick={() => setFlights(true)}
              >
                With flights
              </button>
            </div>
          )}
          <label>
            Departure date <span>(optional)</span>
            <input
              type="date"
              min={minDate}
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>
          <label>
            Travellers
            <select
              value={travellers}
              onChange={(event) => setTravellers(event.target.value)}
            >
              {travellerOptions.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label className={cx("customise-toggle")}>
            <input
              type="checkbox"
              checked={customise}
              onChange={(event) => setCustomise(event.target.checked)}
            />
            I’d like to change something
          </label>
          {customise && (
            <label>
              What would you like to change?
              <textarea
                value={requests}
                onChange={(event) => setRequests(event.target.value)}
                maxLength={1000}
                rows={3}
                placeholder="A different stay, an extra night…"
              />
            </label>
          )}
          {total != null && (
            <p className={cx("enquiry-total")} aria-live="polite">
              <span>
                Estimate for {travellers}{" "}
                {travellers === "1" ? "traveller" : "travellers"}
              </span>
              <strong className="currency-amount">{formatPrice(total)}</strong>
            </p>
          )}
          <button className={cx("button", "button-green")} type="submit">
            <MessageCircle size={18} /> Enquire on WhatsApp
          </button>
          <small>
            No payment now. WhatsApp opens with your trip details, ready to
            send.
          </small>
          <a href={`tel:${site.phones[0].value}`}>
            <Phone size={15} /> Or call {site.phones[0].label}
          </a>
        </form>
      </div>
      {!formVisible && (
        <div className={cx("dialog-bar")}>
          <div>{priceText}</div>
          <button
            type="button"
            className={cx("button", "button-green")}
            onClick={() => form.current?.scrollIntoView({ block: "start" })}
          >
            Enquire
          </button>
        </div>
      )}
    </dialog>
  );
};

export default PackageDialog;
