(function ($) {
  "use strict";
  var T = {
    nl: {
      title: "Schoonmaakdienst | Uw Bedrijfsnaam",
      brand: "Uw Bedrijfsnaam",
      n1: "Over ons", n2: "Waarom wij", n3: "Diensten", n4: "Contact",
      h1: "Uw huis blinkt, zonder zorgen",
      sub: "Betrouwbare schoonmaak voor thuis en kantoor",
      b1: "Vraag een offerte aan", b2: "Onze diensten",
      about_t: "Wie zijn wij",
      about_p: "Wij zijn een schoonmaakbedrijf met ervaren en betrouwbare medewerkers. Wij werken stipt, grondig en met eerlijke prijzen. [Pas deze tekst aan met uw eigen verhaal.]",
      why_t: "Waarom kiezen voor ons",
      w1t: "Altijd op tijd", w1p: "Wij komen op de afgesproken tijd",
      w2t: "Producten inbegrepen", w2p: "Schoonmaakmiddelen en materialen zijn bij de prijs inbegrepen",
      w3t: "Betrouwbaar personeel", w3p: "Zorgvuldig geselecteerde en ervaren medewerkers",
      serv_t: "Onze diensten",
      s1t: "Huishoudelijke schoonmaak", s1p: "Regelmatig of eenmalig, voor uw hele woning.",
      s2t: "Oplevering na verbouwing", s2p: "Stof, verf- en cementresten grondig verwijderd.",
      s3t: "Kantoor en bedrijf", s3p: "Een schone werkplek voor u en uw team.",
      s4t: "Meubels en tapijt", s4p: "Diepe reiniging van banken, matrassen en tapijt.",
      s5t: "Ramen en glas", s5p: "Streeploos schoon, binnen en buiten.",
      contact_t: "Neem contact op",
      contact_p: "Vraag vrijblijvend een offerte aan.",
      f_name: "Naam", f_phone: "Telefoonnummer", f_type: "Type dienst", f_msg: "Uw bericht...",
      send: "Verstuur via WhatsApp",
      footer: "© 2026 Uw Bedrijfsnaam. Alle rechten voorbehouden.",
      wa: "Hallo, ik wil graag een offerte aanvragen."
    },
    en: {
      title: "Cleaning Services | Your Company Name",
      brand: "Your Company Name",
      n1: "About", n2: "Why us", n3: "Services", n4: "Contact",
      h1: "Your home sparkling, no worries",
      sub: "Reliable cleaning for homes and offices",
      b1: "Request a quote", b2: "Our services",
      about_t: "Who we are",
      about_p: "We are a cleaning company with experienced and trustworthy staff. We are punctual, thorough and fairly priced. [Edit this text with your own story.]",
      why_t: "Why choose us",
      w1t: "Always on time", w1p: "We arrive at the agreed time",
      w2t: "Products included", w2p: "Cleaning products and equipment are included in the price",
      w3t: "Trusted staff", w3p: "Carefully selected and experienced cleaners",
      serv_t: "Our services",
      s1t: "Home cleaning", s1p: "Regular or one-off, for your whole home.",
      s2t: "Post-renovation cleaning", s2p: "Dust, paint and cement residue thoroughly removed.",
      s3t: "Office and business", s3p: "A clean workplace for you and your team.",
      s4t: "Furniture and carpet", s4p: "Deep cleaning of sofas, mattresses and carpets.",
      s5t: "Windows and glass", s5p: "Streak-free, inside and out.",
      contact_t: "Get in touch",
      contact_p: "Request a no-obligation quote.",
      f_name: "Name", f_phone: "Phone number", f_type: "Type of service", f_msg: "Your message...",
      send: "Send via WhatsApp",
      footer: "© 2026 Your Company Name. All rights reserved.",
      wa: "Hello, I would like to request a quote."
    }
  };
  var PHONE = "31600000000"; // troque pelo número com código do país (ex.: 31 = Holanda)

  function setLang(l) {
    var d = T[l];
    $("[data-i18n]").each(function () { $(this).text(d[$(this).data("i18n")]); });
    $("[data-ph]").each(function () { $(this).attr("placeholder", d[$(this).data("ph")]); });
    document.title = d.title;
    $("html").attr("lang", l);
    $(".lang-switch button").removeClass("active").filter("[data-lang=" + l + "]").addClass("active");
    try { localStorage.setItem("lang", l); } catch (e) {}
    window.currentLang = l;
  }

  $(function () {
    var l = "nl";
    try { l = localStorage.getItem("lang") || "nl"; } catch (e) {}
    setLang(l);
    $(".lang-switch button").on("click", function () { setLang($(this).data("lang")); });
    $("#waForm").on("submit", function (e) {
      e.preventDefault();
      var d = T[window.currentLang];
      var msg = d.wa + "\n" + d.f_name + ": " + $("#fName").val() + "\n" + d.f_phone + ": " + $("#fPhone").val() + "\n" + d.f_type + ": " + $("#fType").val() + "\n" + $("#fMsg").val();
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg), "_blank");
    });
  });
})(jQuery);
