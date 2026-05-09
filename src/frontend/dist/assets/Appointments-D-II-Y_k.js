import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, d as useComposedRefs, X, e as cn, f as useAuth, L as Layout, B as Button, S as Sparkles, a as Link, g as useQueryClient, u as ue } from "./index-poeFyffU.js";
import { u as useActor, a as useQuery, b as useMutation, c as createActor } from "./backend-JiAt-XY9.js";
import { P as Presence, L as LoaderCircle, E as EmptyState, C as CircleX } from "./index-e0b21Ehw.js";
import { B as Badge, C as Card, a as CardContent } from "./card-DxCJEqt4.js";
import { u as useControllableState, a as useId, P as Primitive, c as composeEventHandlers, b as createContextScope, d as Portal$1, h as hideOthers, R as ReactRemoveScroll, e as useFocusGuards, F as FocusScope, D as DismissableLayer, f as createSlot, g as createContext2 } from "./Combination-BcpThRnE.js";
import { C as Calendar, U as User, a as CreditCard } from "./user-Dv2XOdcV.js";
import { C as Clock } from "./clock-CQZKFy2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
var AppointmentStatus = /* @__PURE__ */ ((AppointmentStatus2) => {
  AppointmentStatus2["cancelled"] = "cancelled";
  AppointmentStatus2["pending"] = "pending";
  AppointmentStatus2["completed"] = "completed";
  AppointmentStatus2["confirmed"] = "confirmed";
  return AppointmentStatus2;
})(AppointmentStatus || {});
var PaymentStatus = /* @__PURE__ */ ((PaymentStatus2) => {
  PaymentStatus2["paid"] = "paid";
  PaymentStatus2["refunded"] = "refunded";
  PaymentStatus2["unpaid"] = "unpaid";
  return PaymentStatus2;
})(PaymentStatus || {});
var DIALOG_NAME = "Dialog";
var [createDialogContext] = createContextScope(DIALOG_NAME);
var [DialogProvider, useDialogContext] = createDialogContext(DIALOG_NAME);
var Dialog$1 = (props) => {
  const {
    __scopeDialog,
    children,
    open: openProp,
    defaultOpen,
    onOpenChange,
    modal = true
  } = props;
  const triggerRef = reactExports.useRef(null);
  const contentRef = reactExports.useRef(null);
  const [open, setOpen] = useControllableState({
    prop: openProp,
    defaultProp: defaultOpen ?? false,
    onChange: onOpenChange,
    caller: DIALOG_NAME
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    DialogProvider,
    {
      scope: __scopeDialog,
      triggerRef,
      contentRef,
      contentId: useId(),
      titleId: useId(),
      descriptionId: useId(),
      open,
      onOpenChange: setOpen,
      onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
      modal,
      children
    }
  );
};
Dialog$1.displayName = DIALOG_NAME;
var TRIGGER_NAME = "DialogTrigger";
var DialogTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDialog, ...triggerProps } = props;
    const context = useDialogContext(TRIGGER_NAME, __scopeDialog);
    const composedTriggerRef = useComposedRefs(forwardedRef, context.triggerRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": context.open,
        "aria-controls": context.contentId,
        "data-state": getState(context.open),
        ...triggerProps,
        ref: composedTriggerRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }
);
DialogTrigger.displayName = TRIGGER_NAME;
var PORTAL_NAME = "DialogPortal";
var [PortalProvider, usePortalContext] = createDialogContext(PORTAL_NAME, {
  forceMount: void 0
});
var DialogPortal$1 = (props) => {
  const { __scopeDialog, forceMount, children, container } = props;
  const context = useDialogContext(PORTAL_NAME, __scopeDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PortalProvider, { scope: __scopeDialog, forceMount, children: reactExports.Children.map(children, (child) => /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Portal$1, { asChild: true, container, children: child }) })) });
};
DialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "DialogOverlay";
var DialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const portalContext = usePortalContext(OVERLAY_NAME, props.__scopeDialog);
    const { forceMount = portalContext.forceMount, ...overlayProps } = props;
    const context = useDialogContext(OVERLAY_NAME, props.__scopeDialog);
    return context.modal ? /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlayImpl, { ...overlayProps, ref: forwardedRef }) }) : null;
  }
);
DialogOverlay$1.displayName = OVERLAY_NAME;
var Slot = createSlot("DialogOverlay.RemoveScroll");
var DialogOverlayImpl = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDialog, ...overlayProps } = props;
    const context = useDialogContext(OVERLAY_NAME, __scopeDialog);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ jsxRuntimeExports.jsx(ReactRemoveScroll, { as: Slot, allowPinchZoom: true, shards: [context.contentRef], children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.div,
        {
          "data-state": getState(context.open),
          ...overlayProps,
          ref: forwardedRef,
          style: { pointerEvents: "auto", ...overlayProps.style }
        }
      ) })
    );
  }
);
var CONTENT_NAME = "DialogContent";
var DialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const portalContext = usePortalContext(CONTENT_NAME, props.__scopeDialog);
    const { forceMount = portalContext.forceMount, ...contentProps } = props;
    const context = useDialogContext(CONTENT_NAME, props.__scopeDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: context.modal ? /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContentModal, { ...contentProps, ref: forwardedRef }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContentNonModal, { ...contentProps, ref: forwardedRef }) });
  }
);
DialogContent$1.displayName = CONTENT_NAME;
var DialogContentModal = reactExports.forwardRef(
  (props, forwardedRef) => {
    const context = useDialogContext(CONTENT_NAME, props.__scopeDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, context.contentRef, contentRef);
    reactExports.useEffect(() => {
      const content = contentRef.current;
      if (content) return hideOthers(content);
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      DialogContentImpl,
      {
        ...props,
        ref: composedRefs,
        trapFocus: context.open,
        disableOutsidePointerEvents: true,
        onCloseAutoFocus: composeEventHandlers(props.onCloseAutoFocus, (event) => {
          var _a;
          event.preventDefault();
          (_a = context.triggerRef.current) == null ? void 0 : _a.focus();
        }),
        onPointerDownOutside: composeEventHandlers(props.onPointerDownOutside, (event) => {
          const originalEvent = event.detail.originalEvent;
          const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
          const isRightClick = originalEvent.button === 2 || ctrlLeftClick;
          if (isRightClick) event.preventDefault();
        }),
        onFocusOutside: composeEventHandlers(
          props.onFocusOutside,
          (event) => event.preventDefault()
        )
      }
    );
  }
);
var DialogContentNonModal = reactExports.forwardRef(
  (props, forwardedRef) => {
    const context = useDialogContext(CONTENT_NAME, props.__scopeDialog);
    const hasInteractedOutsideRef = reactExports.useRef(false);
    const hasPointerDownOutsideRef = reactExports.useRef(false);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      DialogContentImpl,
      {
        ...props,
        ref: forwardedRef,
        trapFocus: false,
        disableOutsidePointerEvents: false,
        onCloseAutoFocus: (event) => {
          var _a, _b;
          (_a = props.onCloseAutoFocus) == null ? void 0 : _a.call(props, event);
          if (!event.defaultPrevented) {
            if (!hasInteractedOutsideRef.current) (_b = context.triggerRef.current) == null ? void 0 : _b.focus();
            event.preventDefault();
          }
          hasInteractedOutsideRef.current = false;
          hasPointerDownOutsideRef.current = false;
        },
        onInteractOutside: (event) => {
          var _a, _b;
          (_a = props.onInteractOutside) == null ? void 0 : _a.call(props, event);
          if (!event.defaultPrevented) {
            hasInteractedOutsideRef.current = true;
            if (event.detail.originalEvent.type === "pointerdown") {
              hasPointerDownOutsideRef.current = true;
            }
          }
          const target = event.target;
          const targetIsTrigger = (_b = context.triggerRef.current) == null ? void 0 : _b.contains(target);
          if (targetIsTrigger) event.preventDefault();
          if (event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.current) {
            event.preventDefault();
          }
        }
      }
    );
  }
);
var DialogContentImpl = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDialog, trapFocus, onOpenAutoFocus, onCloseAutoFocus, ...contentProps } = props;
    const context = useDialogContext(CONTENT_NAME, __scopeDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    useFocusGuards();
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FocusScope,
        {
          asChild: true,
          loop: true,
          trapped: trapFocus,
          onMountAutoFocus: onOpenAutoFocus,
          onUnmountAutoFocus: onCloseAutoFocus,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            DismissableLayer,
            {
              role: "dialog",
              id: context.contentId,
              "aria-describedby": context.descriptionId,
              "aria-labelledby": context.titleId,
              "data-state": getState(context.open),
              ...contentProps,
              ref: composedRefs,
              onDismiss: () => context.onOpenChange(false)
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TitleWarning, { titleId: context.titleId }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef, descriptionId: context.descriptionId })
      ] })
    ] });
  }
);
var TITLE_NAME = "DialogTitle";
var DialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDialog, ...titleProps } = props;
    const context = useDialogContext(TITLE_NAME, __scopeDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.h2, { id: context.titleId, ...titleProps, ref: forwardedRef });
  }
);
DialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "DialogDescription";
var DialogDescription$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDialog, ...descriptionProps } = props;
    const context = useDialogContext(DESCRIPTION_NAME, __scopeDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Primitive.p, { id: context.descriptionId, ...descriptionProps, ref: forwardedRef });
  }
);
DialogDescription$1.displayName = DESCRIPTION_NAME;
var CLOSE_NAME = "DialogClose";
var DialogClose = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeDialog, ...closeProps } = props;
    const context = useDialogContext(CLOSE_NAME, __scopeDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        ...closeProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, () => context.onOpenChange(false))
      }
    );
  }
);
DialogClose.displayName = CLOSE_NAME;
function getState(open) {
  return open ? "open" : "closed";
}
var TITLE_WARNING_NAME = "DialogTitleWarning";
var [WarningProvider, useWarningContext] = createContext2(TITLE_WARNING_NAME, {
  contentName: CONTENT_NAME,
  titleName: TITLE_NAME,
  docsSlug: "dialog"
});
var TitleWarning = ({ titleId }) => {
  const titleWarningContext = useWarningContext(TITLE_WARNING_NAME);
  const MESSAGE = `\`${titleWarningContext.contentName}\` requires a \`${titleWarningContext.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${titleWarningContext.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${titleWarningContext.docsSlug}`;
  reactExports.useEffect(() => {
    if (titleId) {
      const hasTitle = document.getElementById(titleId);
      if (!hasTitle) console.error(MESSAGE);
    }
  }, [MESSAGE, titleId]);
  return null;
};
var DESCRIPTION_WARNING_NAME = "DialogDescriptionWarning";
var DescriptionWarning = ({ contentRef, descriptionId }) => {
  const descriptionWarningContext = useWarningContext(DESCRIPTION_WARNING_NAME);
  const MESSAGE = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${descriptionWarningContext.contentName}}.`;
  reactExports.useEffect(() => {
    var _a;
    const describedById = (_a = contentRef.current) == null ? void 0 : _a.getAttribute("aria-describedby");
    if (descriptionId && describedById) {
      const hasDescription = document.getElementById(descriptionId);
      if (!hasDescription) console.warn(MESSAGE);
    }
  }, [MESSAGE, contentRef, descriptionId]);
  return null;
};
var Root = Dialog$1;
var Portal = DialogPortal$1;
var Overlay = DialogOverlay$1;
var Content = DialogContent$1;
var Title = DialogTitle$1;
var Description = DialogDescription$1;
var Close = DialogClose;
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogFooter({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function DialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description,
    {
      "data-slot": "dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
const APPT_STATUS = {
  [AppointmentStatus.pending]: {
    label: "Pending",
    classes: "bg-accent/20 text-accent-foreground border border-accent/30"
  },
  [AppointmentStatus.confirmed]: {
    label: "Confirmed",
    classes: "bg-primary/15 text-primary border border-primary/30"
  },
  [AppointmentStatus.completed]: {
    label: "Completed",
    classes: "bg-muted text-muted-foreground border border-border"
  },
  [AppointmentStatus.cancelled]: {
    label: "Cancelled",
    classes: "bg-destructive/10 text-destructive border border-destructive/20"
  }
};
const PAYMENT_STATUS = {
  [PaymentStatus.unpaid]: {
    label: "Unpaid",
    classes: "bg-secondary/10 text-secondary-foreground border border-secondary/20"
  },
  [PaymentStatus.paid]: {
    label: "Paid",
    classes: "bg-primary/15 text-primary border border-primary/30"
  },
  [PaymentStatus.refunded]: {
    label: "Refunded",
    classes: "bg-muted text-muted-foreground border border-border"
  }
};
function isUpcoming(appt) {
  const status = appt.status;
  if (status === AppointmentStatus.cancelled || status === AppointmentStatus.completed)
    return false;
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const apptDate = new Date(appt.date);
  apptDate.setHours(0, 0, 0, 0);
  return apptDate >= today;
}
function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  } catch {
    return dateStr;
  }
}
function getBeauticianName(id, beauticians) {
  const b = beauticians.find((b2) => b2.id === id);
  return (b == null ? void 0 : b.name) ?? `Beautician #${id}`;
}
function getServiceName(id, services) {
  const s = services.find((s2) => s2.id === id);
  return (s == null ? void 0 : s.name) ?? `Service #${id}`;
}
function getServicePrice(id, services) {
  const s = services.find((s2) => s2.id === id);
  return (s == null ? void 0 : s.basePrice) ?? BigInt(0);
}
function RescheduleDialog({
  appointmentId,
  currentDate,
  beauticianId,
  onClose
}) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = reactExports.useState(currentDate);
  const [selectedSlot, setSelectedSlot] = reactExports.useState("");
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const { data: slots = [], isLoading: slotsLoading } = useQuery({
    queryKey: ["slots", beauticianId.toString(), selectedDate],
    queryFn: async () => {
      if (!actor || !selectedDate) return [];
      return actor.getAvailableTimeSlots(beauticianId, selectedDate);
    },
    enabled: !!actor && !!selectedDate
  });
  const reschedule = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const ok = await actor.rescheduleAppointment(
        appointmentId,
        selectedDate,
        selectedSlot
      );
      if (!ok) throw new Error("Reschedule failed");
    },
    onSuccess: () => {
      ue.success("Appointment rescheduled!");
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onClose();
    },
    onError: () => ue.error("Could not reschedule. Please try again.")
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-xl", children: "Reschedule Appointment" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { className: "font-body text-sm text-muted-foreground", children: "Select a new date and available time slot." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "reschedule-date",
            className: "block text-xs font-body font-medium text-foreground mb-1.5 uppercase tracking-wide",
            children: "New Date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "reschedule-date",
            type: "date",
            min: today,
            value: selectedDate,
            onChange: (e) => {
              setSelectedDate(e.target.value);
              setSelectedSlot("");
            },
            className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring",
            "data-ocid": "reschedule.date_input"
          }
        )
      ] }),
      selectedDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "block text-xs font-body font-medium text-foreground mb-1.5 uppercase tracking-wide", children: "Available Time Slots" }),
        slotsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground text-sm font-body py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }),
          " Fetching slots…"
        ] }) : slots.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground py-2", children: "No slots available on this date. Try another day." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: slots.map((slot) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedSlot(slot),
            className: `rounded-lg px-2 py-2 text-xs font-body font-medium transition-smooth border ${selectedSlot === slot ? "bg-primary text-primary-foreground border-primary shadow-sm" : "bg-background border-border hover:border-primary/50 hover:bg-primary/5 text-foreground"}`,
            "data-ocid": "reschedule.slot_button",
            children: slot
          },
          slot
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          className: "font-body",
          "data-ocid": "reschedule.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          disabled: !selectedDate || !selectedSlot || reschedule.isPending,
          onClick: () => reschedule.mutate(),
          className: "font-body",
          "data-ocid": "reschedule.confirm_button",
          children: [
            reschedule.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "size-4" }),
            "Confirm Reschedule"
          ]
        }
      )
    ] })
  ] });
}
function CancelDialog({
  appointmentId,
  serviceName,
  onClose
}) {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const cancel = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      const ok = await actor.cancelAppointment(appointmentId);
      if (!ok) throw new Error("Cancellation failed");
    },
    onSuccess: () => {
      ue.success("Appointment cancelled.");
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      onClose();
    },
    onError: () => ue.error("Could not cancel. Please try again.")
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex size-10 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "size-5 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-lg", children: "Cancel Appointment" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { className: "font-body text-sm text-muted-foreground", children: [
        "Are you sure you want to cancel your",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: serviceName }),
        " ",
        "appointment? This action cannot be undone."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          className: "font-body",
          "data-ocid": "cancel.dismiss_button",
          children: "Keep Appointment"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "destructive",
          disabled: cancel.isPending,
          onClick: () => cancel.mutate(),
          className: "font-body",
          "data-ocid": "cancel.confirm_button",
          children: [
            cancel.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "size-4" }),
            "Yes, Cancel"
          ]
        }
      )
    ] })
  ] });
}
function AppointmentCard({
  appt,
  index,
  beauticians,
  services,
  onReschedule,
  onCancel
}) {
  const statusKey = appt.status;
  const paymentKey = appt.paymentStatus;
  const statusCfg = APPT_STATUS[statusKey] ?? APPT_STATUS[AppointmentStatus.pending];
  const paymentCfg = PAYMENT_STATUS[paymentKey] ?? PAYMENT_STATUS[PaymentStatus.unpaid];
  const beauticianName = getBeauticianName(appt.beauticianId, beauticians);
  const serviceName = getServiceName(appt.serviceId, services);
  const price = getServicePrice(appt.serviceId, services);
  const canAct = statusKey === AppointmentStatus.pending || statusKey === AppointmentStatus.confirmed;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "border-border shadow-elegant overflow-hidden transition-smooth hover:shadow-luxury",
      "data-ocid": `appointments.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-1 w-full ${statusKey === AppointmentStatus.confirmed ? "bg-primary" : statusKey === AppointmentStatus.pending ? "bg-accent" : statusKey === AppointmentStatus.cancelled ? "bg-destructive" : "bg-muted"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-0.5 truncate", children: serviceName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-3.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
                  "with ",
                  beauticianName
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `rounded-full px-2.5 py-0.5 text-xs font-body font-medium ${statusCfg.classes}`,
                  children: statusCfg.label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `rounded-full px-2.5 py-0.5 text-xs font-body font-medium flex items-center gap-1 ${paymentCfg.classes}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "size-3" }),
                    paymentCfg.label
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "size-3.5 text-primary" }),
              formatDate(appt.date)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "size-3.5 text-primary" }),
              appt.timeSlot
            ] }),
            price > BigInt(0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto font-display text-sm font-semibold text-primary", children: [
              "₹",
              Number(price).toLocaleString("en-IN")
            ] })
          ] }),
          canAct && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mt-4 pt-4 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => onCancel(appt),
                className: "font-body text-destructive border-destructive/30 hover:bg-destructive/5 hover:border-destructive/50",
                "data-ocid": `appointments.cancel_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "size-3.5" }),
                  "Cancel"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => onReschedule(appt),
                className: "font-body text-primary border-primary/30 hover:bg-primary/5 hover:border-primary/50",
                "data-ocid": `appointments.reschedule_button.${index}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "size-3.5" }),
                  "Reschedule"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function Appointments() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { actor, isFetching } = useActor(createActor);
  const [rescheduleTarget, setRescheduleTarget] = reactExports.useState(null);
  const [cancelTarget, setCancelTarget] = reactExports.useState(
    null
  );
  const storedEmail = typeof window !== "undefined" ? localStorage.getItem("sgs_client_email") ?? "" : "";
  const [emailInput, setEmailInput] = reactExports.useState(storedEmail);
  const [lookupEmail, setLookupEmail] = reactExports.useState(storedEmail);
  const { data: appointments = [], isLoading: apptLoading } = useQuery({
    queryKey: ["appointments", lookupEmail],
    queryFn: async () => {
      if (!actor || !lookupEmail) return [];
      return actor.getAppointmentsByEmail(lookupEmail);
    },
    enabled: !!actor && !isFetching && isAuthenticated && !!lookupEmail
  });
  const { data: beauticians = [] } = useQuery({
    queryKey: ["beauticians"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveBeauticians();
    },
    enabled: !!actor && !isFetching
  });
  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveServices();
    },
    enabled: !!actor && !isFetching
  });
  const upcoming = appointments.filter(isUpcoming);
  const past = appointments.filter((a) => !isUpcoming(a));
  const handleReschedule = reactExports.useCallback((appt) => {
    setRescheduleTarget(appt);
  }, []);
  const handleCancel = reactExports.useCallback((appt) => {
    setCancelTarget(appt);
  }, []);
  const needsEmailEntry = isAuthenticated && !lookupEmail && !apptLoading;
  if (authLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[60vh] items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-8 animate-spin text-primary" }) }) });
  }
  if (needsEmailEntry) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-semibold text-foreground", children: "My Appointments" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "container max-w-sm text-center",
          "data-ocid": "appointments.email_lookup.panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "size-7 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "Enter Your Booking Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mb-6", children: "Enter the email address you used when booking to view your appointments." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: (e) => {
                  e.preventDefault();
                  const trimmed = emailInput.trim();
                  if (trimmed) {
                    localStorage.setItem("sgs_client_email", trimmed);
                    setLookupEmail(trimmed);
                  }
                },
                className: "flex flex-col gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "email",
                      required: true,
                      placeholder: "priya@example.com",
                      value: emailInput,
                      onChange: (e) => setEmailInput(e.target.value),
                      className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring",
                      "data-ocid": "appointments.email_input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      className: "w-full font-body",
                      "data-ocid": "appointments.email_lookup_button",
                      children: "View My Appointments"
                    }
                  )
                ]
              }
            )
          ]
        }
      ) })
    ] });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex min-h-[60vh] flex-col items-center justify-center px-4 text-center",
        "data-ocid": "appointments.auth_wall",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-20 rounded-full bg-primary/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-9 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-semibold text-foreground mb-2", children: "Sign In to View Appointments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm max-w-xs mb-6", children: "Please sign in with Internet Identity to view and manage your beauty appointments." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: login,
              size: "lg",
              className: "font-body",
              "data-ocid": "appointments.signin_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-4" }),
                " Sign In"
              ]
            }
          )
        ]
      }
    ) });
  }
  if (apptLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-semibold text-foreground", children: "My Appointments" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-3xl space-y-4", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-32 rounded-xl bg-muted animate-pulse",
          "data-ocid": "appointments.loading_state"
        },
        n
      )) }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "mb-2 text-primary border-primary/40 font-body text-xs",
            children: "My Bookings"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-semibold text-foreground", children: "My Appointments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm mt-1", children: appointments.length > 0 ? `${upcoming.length} upcoming · ${past.length} past` : "No appointments yet" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          className: "font-body",
          "data-ocid": "appointments.book_new_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/book", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "size-4" }),
            " Book New"
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-3xl space-y-10", children: [
      appointments.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: Calendar,
          title: "No appointments yet",
          description: "Book your first beauty session with us — your glow awaits!",
          actionLabel: "Book Now",
          onAction: () => {
            window.location.href = "/book";
          },
          "data-ocid": "appointments.empty_state"
        }
      ),
      upcoming.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "appointments.upcoming_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "size-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Upcoming" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground font-body", children: [
            upcoming.length,
            " appointment",
            upcoming.length !== 1 ? "s" : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4", children: upcoming.map((appt, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AppointmentCard,
          {
            appt,
            index: i + 1,
            beauticians,
            services,
            onReschedule: handleReschedule,
            onCancel: handleCancel
          },
          appt.id.toString()
        )) })
      ] }),
      past.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "appointments.past_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "size-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Past Appointments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground font-body", children: [
            past.length,
            " appointment",
            past.length !== 1 ? "s" : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4 opacity-80", children: past.map((appt, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AppointmentCard,
          {
            appt,
            index: i + 1,
            beauticians,
            services,
            onReschedule: handleReschedule,
            onCancel: handleCancel
          },
          appt.id.toString()
        )) })
      ] }),
      appointments.length > 0 && upcoming.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-muted/30 p-6 text-center",
          "data-ocid": "appointments.no_upcoming_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "size-8 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-semibold text-foreground mb-1", children: "No upcoming appointments" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-muted-foreground mb-4", children: "Ready for your next glow-up?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                asChild: true,
                size: "sm",
                className: "font-body",
                "data-ocid": "appointments.book_cta_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: "Book a Session" })
              }
            )
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!rescheduleTarget,
        onOpenChange: (open) => {
          if (!open) setRescheduleTarget(null);
        },
        children: rescheduleTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
          RescheduleDialog,
          {
            appointmentId: rescheduleTarget.id,
            currentDate: rescheduleTarget.date,
            beauticianId: rescheduleTarget.beauticianId,
            onClose: () => setRescheduleTarget(null)
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!cancelTarget,
        onOpenChange: (open) => {
          if (!open) setCancelTarget(null);
        },
        children: cancelTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
          CancelDialog,
          {
            appointmentId: cancelTarget.id,
            serviceName: getServiceName(cancelTarget.serviceId, services),
            onClose: () => setCancelTarget(null)
          }
        )
      }
    )
  ] });
}
export {
  Appointments as default
};
