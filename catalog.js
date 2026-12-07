/* Business Hub — product catalogue & cart logic (shared by every page).
   Prices live in PRODUCTS below and nowhere else: edit them here, and the
   cart, checkout and every offer-card price on the site follow. */
var BHCart = (function(){
  var KEY = "bh_cart_v1";
  var PRODUCTS = {"llc-standard": {"name": "LLC \u2014 Standard package", "price": 139, "kind": "package"}, "llc-gateway": {"name": "LLC \u2014 Payment Gateway package", "price": 239, "kind": "package"}, "llc-premium": {"name": "LLC \u2014 Premium package", "price": 539, "kind": "package"}, "ccorp-standard": {"name": "C-Corp \u2014 Standard package", "price": 140, "kind": "package"}, "ccorp-gateway": {"name": "C-Corp \u2014 Payment Gateway package", "price": 440, "kind": "package"}, "ccorp-premium": {"name": "C-Corp \u2014 Premium package", "price": 520, "kind": "package"}, "ra-bundle": {"name": "Registered agent + US business address + mail forwarding (1 year)", "price": 139, "kind": "addon"}, "addon-renewal": {"name": "Registered agent, address & mail forwarding renewal (1 year)", "price": 140, "kind": "addon"}, "ra-guard": {"name": "Premium registered agent + Compliance Guard (1 year)", "price": 187, "kind": "addon"}, "ra-change": {"name": "Change of registered agent filing", "price": 140, "kind": "addon"}, "addr-unique": {"name": "Unique US business address + mail forwarding (1 year)", "price": 140, "kind": "addon"}, "mail-10": {"name": "Mail forwarding \u2014 10 pieces", "price": 40, "kind": "addon"}, "mail-25": {"name": "Mail forwarding \u2014 25 pieces", "price": 69, "kind": "addon"}, "phone-setup": {"name": "US phone number setup (Tello eSIM)", "price": 20, "kind": "addon"}, "ein-standard": {"name": "EIN registration \u2014 Standard", "price": 40, "kind": "addon"}, "ein-premium": {"name": "EIN registration \u2014 Premium priority support", "price": 60, "kind": "addon"}, "ein-147c": {"name": "EIN verification letter (147C) request", "price": 40, "kind": "addon"}, "ein-fast": {"name": "Fast EIN upgrade (3-business-day handling)", "price": 40, "kind": "addon"}, "itin-standard": {"name": "ITIN registration \u2014 Standard", "price": 290, "kind": "addon"}, "itin-premium": {"name": "ITIN registration \u2014 Premium priority support", "price": 340, "kind": "addon"}, "duns": {"name": "DUNS number registration", "price": 40, "kind": "addon"}, "stripe-setup": {"name": "Stripe account setup & verification", "price": 40, "kind": "addon"}, "bank-wise": {"name": "Wise GBP business account application assistance", "price": 90, "kind": "addon"}, "bank-relay": {"name": "Relay bank account application assistance", "price": 90, "kind": "addon"}, "bank-flex": {"name": "Flex business account application assistance", "price": 90, "kind": "addon"}, "addon-5472": {"name": "Single-member LLC tax filing \u2014 Form 5472 + pro-forma 1120", "price": 139, "kind": "addon"}, "tax-smllc-income": {"name": "Single-member LLC tax filing with US income \u2014 1120 + 5472 + 1040-NR", "price": 389, "kind": "addon"}, "tax-multimember": {"name": "Multi-member LLC tax filing \u2014 Form 1065 + Schedule K-1s", "price": 590, "kind": "addon"}, "addon-1120": {"name": "C-Corp tax filing \u2014 Form 1120", "price": 389, "kind": "addon"}, "tax-1040nr-personal": {"name": "Form 1040-NR \u2014 personal US tax return (non-resident)", "price": 239, "kind": "addon"}, "tax-1040nr-partner": {"name": "Form 1040-NR for a partner outside the US", "price": 239, "kind": "addon"}, "tax-1040-partner-us": {"name": "Form 1040 for a partner in the US", "price": 390, "kind": "addon"}, "tax-consult": {"name": "Basic tax consultation", "price": 40, "kind": "addon"}, "annual-report": {"name": "Standard annual report filing (state fee extra)", "price": 89, "kind": "addon"}, "annual-report-sameday": {"name": "Same-day annual report filing (state fee extra)", "price": 140, "kind": "addon"}, "op-agreement": {"name": "Operating agreement", "price": 40, "kind": "addon"}, "resale-cert": {"name": "US resale certificate (sales tax registration)", "price": 89, "kind": "addon"}, "boi-standard": {"name": "Standard BOI filing (foreign-registered companies)", "price": 29, "kind": "addon"}, "boi-premium": {"name": "Premium BOI filing + annual compliance (foreign-registered companies)", "price": 49, "kind": "addon"}, "trademark": {"name": "US trademark registration (per class, USPTO fee included)", "price": 790, "kind": "addon"}};
  var STATE_FEES = {"alabama": 200, "alaska": 250, "arizona": 50, "arkansas": 45, "california": 70, "colorado": 50, "connecticut": 120, "delaware": 300, "district-of-columbia": 99, "florida": 125, "georgia": 100, "hawaii": 50, "idaho": 100, "illinois": 150, "indiana": 95, "iowa": 50, "kansas": 160, "kentucky": 40, "louisiana": 100, "maine": 175, "maryland": 100, "massachusetts": 500, "michigan": 50, "minnesota": 135, "mississippi": 50, "missouri": 50, "montana": 35, "nebraska": 100, "nevada": 425, "new-hampshire": 100, "new-jersey": 125, "new-mexico": 50, "new-york": 200, "north-carolina": 125, "north-dakota": 135, "ohio": 99, "oklahoma": 100, "oregon": 100, "pennsylvania": 125, "rhode-island": 150, "south-carolina": 110, "south-dakota": 150, "tennessee": 300, "texas": 300, "utah": 54, "vermont": 125, "virginia": 100, "washington": 200, "west-virginia": 100, "wisconsin": 130, "wyoming": 100};
  var STATE_NAMES = {"alabama": "Alabama", "alaska": "Alaska", "arizona": "Arizona", "arkansas": "Arkansas", "california": "California", "colorado": "Colorado", "connecticut": "Connecticut", "delaware": "Delaware", "district-of-columbia": "District of Columbia", "florida": "Florida", "georgia": "Georgia", "hawaii": "Hawaii", "idaho": "Idaho", "illinois": "Illinois", "indiana": "Indiana", "iowa": "Iowa", "kansas": "Kansas", "kentucky": "Kentucky", "louisiana": "Louisiana", "maine": "Maine", "maryland": "Maryland", "massachusetts": "Massachusetts", "michigan": "Michigan", "minnesota": "Minnesota", "mississippi": "Mississippi", "missouri": "Missouri", "montana": "Montana", "nebraska": "Nebraska", "nevada": "Nevada", "new-hampshire": "New Hampshire", "new-jersey": "New Jersey", "new-mexico": "New Mexico", "new-york": "New York", "north-carolina": "North Carolina", "north-dakota": "North Dakota", "ohio": "Ohio", "oklahoma": "Oklahoma", "oregon": "Oregon", "pennsylvania": "Pennsylvania", "rhode-island": "Rhode Island", "south-carolina": "South Carolina", "south-dakota": "South Dakota", "tennessee": "Tennessee", "texas": "Texas", "utah": "Utah", "vermont": "Vermont", "virginia": "Virginia", "washington": "Washington", "west-virginia": "West Virginia", "wisconsin": "Wisconsin", "wyoming": "Wyoming"};
  function load(){ try { var raw = localStorage.getItem(KEY); var arr = raw ? JSON.parse(raw) : []; return (arr && typeof arr.length === "number") ? arr : []; } catch(e){ return []; } }
  function save(items){ try { localStorage.setItem(KEY, JSON.stringify(items)); } catch(e){} }
  function feeFor(line){ var p = PRODUCTS[line.id]; if (!p || p.kind !== "package") return 0; return STATE_FEES[line.state] || 0; }
  function unitPrice(line){ var p = PRODUCTS[line.id]; return p ? p.price : 0; }
  function lineTotal(line){ return (unitPrice(line) + feeFor(line)) * (line.qty || 1); }
  function total(items){ var s = 0; for (var i = 0; i < items.length; i++) s += lineTotal(items[i]); return s; }
  function count(items){ var s = 0; for (var i = 0; i < items.length; i++) s += (items[i].qty || 1); return s; }
  function addToCart(id, state){
    var items = load(), found = null;
    for (var i = 0; i < items.length; i++){
      if (items[i].id === id && items[i].state === (state || null)) { found = items[i]; break; }
    }
    if (found) { found.qty = (found.qty || 1) + 1; }
    else { items.push({id: id, state: state || null, qty: 1}); }
    save(items);
    return items;
  }
  function setState(index, state){ var items = load(); if (items[index]) { items[index].state = state; save(items); } return items; }
  function removeLine(index){ var items = load(); items.splice(index, 1); save(items); return items; }
  function clear(){ save([]); }
  return {KEY: KEY, PRODUCTS: PRODUCTS, STATE_FEES: STATE_FEES, STATE_NAMES: STATE_NAMES,
          load: load, save: save, addToCart: addToCart, setState: setState, removeLine: removeLine,
          clear: clear, feeFor: feeFor, unitPrice: unitPrice, lineTotal: lineTotal, total: total, count: count};
})();

/* DOM wiring: price hydration, cart badge, add-to-cart buttons, cart page
   rendering and the checkout/order-request form. Runs on every page; each
   part quietly does nothing when its elements are absent. */
(function(){
  if (typeof document === "undefined" || typeof BHCart === "undefined") return;
  var money = function(n){ return "$" + n.toLocaleString("en-US"); };
  function toast(msg){
    var t = document.getElementById("bhToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    window.clearTimeout(t._h);
    t._h = window.setTimeout(function(){ t.classList.remove("show"); }, 2200);
  }
  function refreshBadge(){
    var b = document.getElementById("cartCount");
    if (!b) return;
    var c = BHCart.count(BHCart.load());
    b.textContent = c;
    b.classList.toggle("on", c > 0);
  }
  function hydratePrices(){
    document.querySelectorAll("[data-price-for]").forEach(function(el){
      var p = BHCart.PRODUCTS[el.getAttribute("data-price-for")];
      if (p) el.textContent = money(p.price);
    });
  }
  function renderCart(){
    var linesEl = document.getElementById("cartLines");
    if (!linesEl) return;
    var items = BHCart.load();
    var emptyEl = document.getElementById("cartEmpty"),
        wrapEl = document.getElementById("cartWrap");
    if (!items.length){
      if (emptyEl) emptyEl.style.display = "";
      if (wrapEl) wrapEl.style.display = "none";
      linesEl.innerHTML = "";
      return;
    }
    if (emptyEl) emptyEl.style.display = "none";
    if (wrapEl) wrapEl.style.display = "";
    var html = "";
    items.forEach(function(line, i){
      var p = BHCart.PRODUCTS[line.id];
      if (!p) return;
      var breakdown, stateCtl = "";
      if (p.kind === "package"){
        breakdown = money(p.price) + " package + " + money(BHCart.feeFor(line)) + " " +
                    (BHCart.STATE_NAMES[line.state] || "") + " state filing fee";
        var opts = "";
        Object.keys(BHCart.STATE_FEES).forEach(function(slug){
          opts += '<option value="' + slug + '"' + (slug === line.state ? " selected" : "") + ">" +
                  BHCart.STATE_NAMES[slug] + " \u2014 " + money(BHCart.STATE_FEES[slug]) + " fee</option>";
        });
        stateCtl = '<label class="line-state">Formation state <select data-state-for="' + i + '">' + opts + "</select></label>";
      } else {
        breakdown = money(p.price) + " flat fee";
      }
      var qty = (line.qty || 1) > 1 ? ' <span class="breakdown">\u00d7 ' + line.qty + "</span>" : "";
      html += '<div class="cart-line"><div><h3>' + p.name + qty + '</h3><div class="breakdown">' + breakdown + "</div>" + stateCtl +
              '<div style="margin-top:10px"><button type="button" class="remove-btn" data-remove="' + i + '">Remove</button></div></div>' +
              '<div class="ltotal">' + money(BHCart.lineTotal(line)) + "</div></div>";
    });
    linesEl.innerHTML = html;
    var tot = money(BHCart.total(items));
    var so = document.getElementById("cartSubtotalOut"); if (so) so.textContent = tot;
    var to = document.getElementById("cartTotalOut"); if (to) to.textContent = tot;
    linesEl.querySelectorAll("[data-remove]").forEach(function(b){
      b.addEventListener("click", function(){
        BHCart.removeLine(parseInt(b.getAttribute("data-remove"), 10));
        refreshBadge(); renderCart();
      });
    });
    linesEl.querySelectorAll("[data-state-for]").forEach(function(sel){
      sel.addEventListener("change", function(){
        BHCart.setState(parseInt(sel.getAttribute("data-state-for"), 10), sel.value);
        refreshBadge(); renderCart();
      });
    });
  }
  document.querySelectorAll("[data-add]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var wrap = btn.closest(".addcart");
      var sel = wrap ? wrap.querySelector(".addcart-state") : null;
      var state = sel ? sel.value : (btn.getAttribute("data-state") || null);
      BHCart.addToCart(btn.getAttribute("data-add"), state);
      refreshBadge(); renderCart();
      toast("Added to cart");
    });
  });
  hydratePrices();
  refreshBadge();
  renderCart();
  var coForm = document.getElementById("checkoutForm");
  if (coForm){
    coForm.addEventListener("submit", function(e){
      e.preventDefault();
      var items = BHCart.load();
      if (!items.length) return;
      var name = document.getElementById("coName").value.trim(),
          email = document.getElementById("coEmail").value.trim(),
          wa = document.getElementById("coWhatsApp").value.trim(),
          country = document.getElementById("coCountry").value.trim(),
          company = document.getElementById("coCompany").value.trim(),
          notes = document.getElementById("coNotes").value.trim();
      var ref = "BH-" + Date.now();
      var lines = items.map(function(line){
        var p = BHCart.PRODUCTS[line.id], fee = BHCart.feeFor(line);
        var detail = p.kind === "package"
          ? money(p.price) + " + " + money(fee) + " " + (BHCart.STATE_NAMES[line.state] || "") + " state filing fee"
          : money(p.price);
        return "- " + p.name + ((line.qty || 1) > 1 ? " x" + line.qty : "") + " (" + detail + "): " + money(BHCart.lineTotal(line));
      });
      var summary = lines.join("\n") + "\nTotal: " + money(BHCart.total(items)) + " USD";
      var done = document.getElementById("orderDone");
      if (done){
        document.getElementById("orderRef").textContent = ref;
        document.getElementById("orderEmailOut").textContent = email;
        document.getElementById("orderSummary").textContent = summary;
        done.hidden = false;
      }
      var subject = "Business Hub order request " + ref;
      var bodyTxt = "Order reference: " + ref + "\n\nName: " + name + "\nEmail: " + email + "\nWhatsApp: " + wa +
        "\nCountry of residence: " + country + "\nDesired company name: " + (company || "(not decided yet)") +
        "\n\nOrder:\n" + summary + "\n\nNotes:\n" + (notes || "(none)") +
        "\n\nPayment: I understand payment is completed via the invoice and secure payment link emailed to me.";
      BHCart.clear();
      refreshBadge();
      renderCart();
      if (done) done.scrollIntoView({behavior: "smooth", block: "center"});
      window.location.href = "mailto:info@zemcozone.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyTxt);
    });
  }
})();
