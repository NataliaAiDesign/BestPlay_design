/* @ds-bundle: {"format":4,"namespace":"Cashout","components":[]} */
(function () {
  if (!window.React) return; // the React scripts did not load: define nothing, so a page's other scripts keep running
  var React = window.React, h = React.createElement;
  /* The website's preview helpers: Copy (a code snippet with a Copy button) and Demo (a captioned stage), which the Foundations cards
     (each card's preview.html in design-system/components) draw with. The cash out is Figma's First cash out/Sheet and the app's FirstCashSheet
     (app/src/screens/first-cash-ui.js, app/first-cash.css); its old detached copies are gone. */
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }

  // Copy text from inside a sandboxed preview frame: Clipboard API, then execCommand, then select.
  function copyText(text, el) {
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      if (!ok && el) { var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
      return ok;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
    } catch (e) {}
    return Promise.resolve(fallback());
  }

  function Copy(props) {
    var st = React.useState(""), msg = st[0], set = st[1];
    var ref = React.useRef(null);
    function go() { copyText(props.code, ref.current).then(function (ok) { set(ok ? "Copied" : "Selected"); setTimeout(function () { set(""); }, 1400); }); }
    return h("div", { className: cx("co-code", props.inline && "co-code-inline") },
      props.label ? h("span", { className: "co-code-label" }, props.label) : null,
      /* It scrolls, so the keyboard must reach it. The role is what makes the label valid (aria-label on a bare <pre> is not); "group" rather than "region" keeps every snippet out of the landmarks list. */
      h("pre", { ref: ref, tabIndex: 0, role: "group", "aria-label": (props.label || "Code") + " snippet" }, props.code),
      h("button", { type: "button", className: "co-copy", onClick: go, "aria-label": "Copy " + (props.label || "code") }, msg || "Copy"));
  }

  function Demo(props) {
    return h("figure", { className: "co-demo" }, h("div", { className: "co-demo-stage" }, props.children), props.caption ? h("figcaption", null, props.caption) : null);
  }

  window.Cashout = Object.assign(window.Cashout || {}, { Copy: Copy, Demo: Demo });
})();
