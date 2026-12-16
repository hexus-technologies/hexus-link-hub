
(function () {
  const config = window.HEXUS_CONFIG || {};
  const host = document.getElementById("link-groups");
  const placeholder = /REPLACE-WITH|^https:\/\/$/i;

  function usable(url) {
    return typeof url === "string" &&
      url.trim() !== "" &&
      !placeholder.test(url) &&
      !url.includes("REPLACE-WITH") &&
      /^(https:\/\/|mailto:|tel:|\.\/)/i.test(url);
  }

  function render() {
    if (!host) return;

    host.innerHTML = "";
    let visibleCount = 0;

    (config.groups || []).forEach(group => {
      const links = (group.links || []).filter(link =>
        usable(link.url)
      );

      if (!links.length) return;

      const heading = document.createElement("div");
      heading.className = "group-label";
      heading.textContent = (group.title || "LINKS").toUpperCase();
      host.appendChild(heading);

      links.forEach(link => {
        visibleCount++;

        const a = document.createElement("a");
        a.className = "link-card";
        a.href = link.url;
        a.setAttribute("aria-label", link.title || "Open link");

        if (/^https:\/\//i.test(link.url)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }

        const icon = document.createElement("span");
        icon.className = "link-icon";
        icon.textContent = link.icon || "↗";

        const copy = document.createElement("span");
        copy.className = "link-copy";

        const title = document.createElement("span");
        title.className = "link-title";
        title.textContent = link.title || "Open link";

        const desc = document.createElement("span");
        desc.className = "link-description";
        desc.textContent = link.description || "";

        copy.append(title, desc);

        const arrow = document.createElement("span");
        arrow.className = "arrow";
        arrow.textContent = "↗";

        a.append(icon, copy, arrow);
        host.appendChild(a);
      });
    });

    if (!visibleCount) {
      const note = document.createElement("p");
      note.className = "empty-note";
      note.textContent =
        "Company links are being prepared. Please check back soon.";
      host.appendChild(note);
    }

    const contact = document.getElementById("primary-contact");

    if (contact && usable(config.primaryContact)) {
      contact.href = config.primaryContact;
    } else if (contact) {
      contact.style.display = "none";
    }

    const year = document.getElementById("year");
    if (year) {
      year.textContent = new Date().getFullYear();
    }
  }

  render();
})();
