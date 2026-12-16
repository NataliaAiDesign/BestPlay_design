/* The Popup and its AdTag for the Cashout design system: the website's Components page shows them.
   Built by tools/build.py into design-system/components/popup.js. Adds to window.Cashout. */
(function () {
  if (!window.React) return; // the React scripts did not load: define nothing, so a page's other scripts keep running
  var React = window.React, h = React.createElement;
  var A = { pile: "__PILE__" };

  // Popup: the one frame for centered pop-ups. Fixed frame, free header art and body content.
  // size: "compact" | "standard" | "hero" · card: "light" | "dark" · tone: "claim" | "offer"
  function Popup(props) {
    var style = {}; if (props.bg) style["--pp-bg"] = props.bg; if (props.headBg) style["--pp-head"] = props.headBg;
    var hasHead = props.head != null || props.eyebrow != null;
    return h("div", { className: "pp-demo" + (props.dismiss ? " has-dismiss" : "") + (props.className ? " " + props.className : "") },
      h("div", { className: "pp", "data-size": props.size || "standard", "data-card": props.card || props.theme || "light", style: style },
        props.over ? h("div", { className: "pp-over" }, props.over) : null,
        h("div", { className: "pp-card" },
          hasHead ? h("div", { className: "pp-head", "data-curve": props.curve ? "" : undefined }, props.head, props.eyebrow ? h("div", { className: "pp-eyebrow" }, props.eyebrow) : null) : null,
          h("div", { className: "pp-body" },
            /* h2, not h4: the pop-up's title is the top heading of what it presents. As an h4 it
               followed the specimen's own h2 on the Components page and skipped two levels. */
            props.title ? h("h2", { className: "pp-title" }, props.title) : null,
            props.text ? h("p", { className: "pp-text" }, props.text) : null,
            props.children,
            props.amount ? h("div", { className: "pp-amount" }, props.amount) : null,
            props.action ? h("button", { type: "button", className: "pp-btn", "data-tone": props.tone || "claim", onClick: props.onAction }, props.action, props.ad ? h(AdTag, { key: "ad" }) : null) : null))),
      props.dismiss ? h("button", { type: "button", className: "pp-dismiss", onClick: props.onDismiss }, props.dismiss) : null);
  }
  // the pictures the Components page's demos put in a pop-up (the coin pile of the Hero demo)
  Popup.art = A;
  function AdTag() { return h("span", { className: "pp-adtag", role: "img", "aria-label": "Watch ad", title: "Watch ad" }); }
  window.Cashout = Object.assign(window.Cashout || {}, { Popup: Popup, AdTag: AdTag });
})();
