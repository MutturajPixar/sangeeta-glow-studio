import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Common "types/common";
import LeadTypes "types/leads";
import BeauticianTypes "types/beauticians";
import ServiceTypes "types/services";
import ApptTypes "types/appointments";
import LeadsApi "mixins/leads-api";
import BeauticiansApi "mixins/beauticians-api";
import ServicesApi "mixins/services-api";
import AppointmentsApi "mixins/appointments-api";
import PaymentsApi "mixins/payments-api";
import Stripe "mo:caffeineai-stripe/stripe";
import BeauticiansLib "lib/beauticians";
import ServicesLib "lib/services";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Runtime "mo:core/Runtime";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Shared mutable counters
  let counters = {
    var nextLeadId : Common.ID = 0;
    var nextBeauticianId : Nat = 0;
    var nextServiceId : Nat = 0;
    var nextAppointmentId : Common.ID = 0;
  };

  // Data stores
  let leads = Map.empty<Common.ID, LeadTypes.Lead>();
  let beauticians = Map.empty<Nat, BeauticianTypes.Beautician>();
  let services = Map.empty<Nat, ServiceTypes.Service>();
  let appointments = Map.empty<Common.ID, ApptTypes.Appointment>();

  // Stripe config holder
  let stripeConfig = { var config : ?Stripe.StripeConfiguration = null };

  // Seed sample data on first boot (idempotent - only runs when empty)
  if (beauticians.isEmpty()) {
    ignore BeauticiansLib.createBeautician(
      beauticians, counters.nextBeauticianId,
      "Priya Sharma",
      ["Bridal Makeup", "Hair Styling", "Skin Care"],
      12,
      "Priya is a highly skilled bridal specialist with over a decade of experience transforming brides on their most special day. Her expertise in traditional and contemporary makeup techniques makes her the go-to artist for weddings and special events.",
    );
    counters.nextBeauticianId += 1;
    ignore BeauticiansLib.createBeautician(
      beauticians, counters.nextBeauticianId,
      "Anjali Mehta",
      ["Facials", "Waxing", "Eyebrow Threading", "Nail Art"],
      8,
      "Anjali brings precision and artistry to every treatment. Known for her flawless nail art and relaxing facial treatments, she has built a loyal clientele who trust her for their regular beauty maintenance.",
    );
    counters.nextBeauticianId += 1;
    ignore BeauticiansLib.createBeautician(
      beauticians, counters.nextBeauticianId,
      "Deepika Nair",
      ["Hair Color", "Keratin Treatment", "Balayage", "Hair Extensions"],
      10,
      "Deepika is a certified hair color expert trained in the latest international techniques. Her creative approach to balayage and color corrections has earned her recognition as one of the top hair specialists in the studio.",
    );
    counters.nextBeauticianId += 1;
  };

  if (services.isEmpty()) {
    ignore ServicesLib.createService(
      services, counters.nextServiceId,
      "Bridal Full Makeup",
      "Complete bridal transformation including foundation, contouring, eye makeup, and long-lasting setting. Includes trial session and touch-up kit.",
      #makeup, 120, 150000, 30,
    );
    counters.nextServiceId += 1;
    ignore ServicesLib.createService(
      services, counters.nextServiceId,
      "Luxury Facial",
      "Deep cleansing facial using premium skincare products. Includes exfoliation, steam, extractions, mask, and hydrating serum for a radiant glow.",
      #skin, 60, 8000, 20,
    );
    counters.nextServiceId += 1;
    ignore ServicesLib.createService(
      services, counters.nextServiceId,
      "Balayage Hair Color",
      "Freehand hair painting technique that creates a natural sun-kissed look. Custom blending of colors tailored to your skin tone and style.",
      #hair, 150, 20000, 25,
    );
    counters.nextServiceId += 1;
    ignore ServicesLib.createService(
      services, counters.nextServiceId,
      "Gel Nail Extension",
      "Professional gel nail extensions with custom shape, length, and nail art design. Long-lasting, chip-resistant finish with a high-gloss top coat.",
      #nails, 90, 6500, 20,
    );
    counters.nextServiceId += 1;
    ignore ServicesLib.createService(
      services, counters.nextServiceId,
      "Keratin Smoothing Treatment",
      "Professional keratin treatment that eliminates frizz, adds shine, and makes hair more manageable for up to 5 months. Suitable for all hair types.",
      #hair, 180, 25000, 30,
    );
    counters.nextServiceId += 1;
  };

  // Domain mixins
  include LeadsApi(accessControlState, leads, counters);
  include BeauticiansApi(accessControlState, beauticians, counters);
  include ServicesApi(accessControlState, services, counters);
  include AppointmentsApi(accessControlState, appointments, counters);

  // lintoko: is-stripe-configured
  public query func isStripeConfigured() : async Bool {
    stripeConfig.config != null;
  };

  // lintoko: set-stripe-configuration
  public shared ({ caller }) func setStripeConfiguration(
    config : Stripe.StripeConfiguration,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    stripeConfig.config := ?config;
  };

  // lintoko: create-checkout-session
  public shared ({ caller }) func createCheckoutSession(
    items : [Stripe.ShoppingItem],
    successUrl : Text,
    cancelUrl : Text,
  ) : async Text {
    let cfg = switch (stripeConfig.config) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?c) { c };
    };
    await Stripe.createCheckoutSession(cfg, caller, items, successUrl, cancelUrl, transform);
  };

  // lintoko: get-stripe-session-status
  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    let cfg = switch (stripeConfig.config) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?c) { c };
    };
    await Stripe.getSessionStatus(cfg, sessionId, transform);
  };

  // lintoko: transform-function
  public query func transform(
    input : OutCall.TransformationInput,
  ) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Payments mixin (depends on transform being defined above)
  include PaymentsApi(accessControlState, appointments, stripeConfig, transform);
};
