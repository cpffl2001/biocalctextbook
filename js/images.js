/* Real-world photos. Every image is public domain or CC0, downloaded from Wikimedia Commons
   and stored in img/. Credits are listed on the #credits page. */
(function () {
  const C = "https://commons.wikimedia.org/wiki/File:";
  BOOK.images = {
    forest: { src: "img/forest.jpg", w: 480, h: 640,
      alt: "A wildland firefighter in protective gear sets a small controlled burn on the floor of a ponderosa pine forest.",
      cap: "Forest restoration in a ponderosa pine stand. Foresters model how a stand grows year after year.",
      title: "USFWS Restoration of Ponderosa Pine Forest", by: "U.S. Fish and Wildlife Service, Pacific Region", lic: "Public domain (U.S. government work)",
      url: C + "USFWS_Restoration_of_Ponderosa_Pine_Forest_(26498393031).jpg", ch: "Chapter 1, Example 1.10" },
    glucose: { src: "img/glucose-meters.jpg", w: 800, h: 548,
      alt: "Four handheld blood glucose meters of different makes lying on a white table.",
      cap: "Blood glucose meters. Each reading is one moment in time; the rate of change between readings is the question.",
      title: "Glucose meters", by: "Christopher Tidy (Christidy), released into the public domain", lic: "Public domain",
      url: C + "Glucose_meters.jpg", ch: "Chapter 2 introduction" },
    salmon: { src: "img/salmon.jpg", w: 900, h: 507,
      alt: "Underwater view of a school of young Chinook salmon swimming in a hatchery raceway.",
      cap: "Juvenile Chinook salmon in a hatchery raceway. Hatcheries tune diet to fish size.",
      title: "Coleman NFH Chinook salmon juvenile in raceway", by: "Laura Mahoney, U.S. Fish and Wildlife Service", lic: "Public domain (U.S. government work)",
      url: C + "Coleman_NFH_Chinook_salmon_juvenile_in_raceway.png", ch: "Chapter 3, Groupwork 4" },
    ecoli: { src: "img/ecoli.jpg", w: 761, h: 640,
      alt: "Black and white scanning electron micrograph of many rod-shaped E. coli bacteria, some dividing.",
      cap: "E. coli under a scanning electron microscope. A colony grows fast at first, then levels off as it runs out of room and food.",
      title: "E. coli Bacteria", by: "National Institute of Allergy and Infectious Diseases (NIAID)", lic: "Public domain (U.S. government work)",
      url: C + "E._coli_Bacteria_(7316101966).jpg", ch: "Chapter 4, Logistic growth" },
    runners: { src: "img/runners.jpg", w: 900, h: 600,
      alt: "A large crowd of runners on a wooded trail during a race, with bare autumn trees on both sides.",
      cap: "Runners in a Marine Corps Marathon race. Speed times time gives distance, even when the speed keeps changing.",
      title: "Runners in Marine Corps Marathon 17.75 km race at Prince William Forest Park, VA", by: "Lance Cpl. Braydon Rogers, U.S. Marine Corps", lic: "Public domain (U.S. government work)",
      url: C + "Runners_in_Marine_Corps_Marathon_17.75_km_race_at_Prince_William_Forest_Park,_VA,_March_2025.jpg", ch: "Chapter 5, Example 5.4" },
    maunaloa: { src: "img/mauna-loa.jpg", w: 900, h: 506,
      alt: "The white buildings and instrument towers of NOAA's Mauna Loa Observatory on a snowy volcanic slope above the clouds.",
      cap: "NOAA's Mauna Loa Observatory in Hawaii, where atmospheric CO₂ has been measured since 1958.",
      title: "NOAA Mauna Loa Observatory in Hawaii", by: "NOAA", lic: "Public domain (U.S. government work)",
      url: C + "NOAA_Mauna_Loa_Observatory_in_Hawaii.png", ch: "Chapter 6, Carbon dioxide in the atmosphere" },
    telomere: { src: "img/telomere.jpg", w: 637, h: 640,
      alt: "Stick model of telomere DNA folded into a square four-stranded structure, drawn in white, blue and red on black.",
      cap: "Molecular model of telomere DNA, the protective cap on the end of a chromosome.",
      title: "Telomere quadruplex", by: "Tim Vickers, released into the public domain", lic: "Public domain",
      url: C + "Telomere_quadruplex.jpg", ch: "Chapter 7, Groupwork 10" },
    thermometer: { src: "img/thermometer.jpg", w: 900, h: 565,
      alt: "A white digital fever thermometer with a blue button lying on a light surface.",
      cap: "A digital thermometer. When the body is cooling, its temperature follows Newton's law of cooling.",
      title: "Thermometer (Fever)", by: "Alabama Cooperative Extension System", lic: "CC0 1.0 (public domain dedication)",
      url: C + "Thermometer_(Fever)_(50838273611).jpg", ch: "Chapter 8, Newton's law of cooling" }
  };
  BOOK.fig = function (k, cls) {
    const m = BOOK.images[k];
    return `<figure class="photo${cls ? " " + cls : ""}"><img src="${m.src}" width="${m.w}" height="${m.h}" alt="${m.alt}" loading="lazy" decoding="async"><figcaption>${m.cap} <span class="credit">Photo: ${m.by}. ${m.lic}. <a href="#credits">Credits</a></span></figcaption></figure>`;
  };
})();
